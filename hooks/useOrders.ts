import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../supabaseClient';

export type OrderStatus = 'PENDING' | 'COMPLETED' | 'CANCELLED' | 'REFUNDED';

export interface OrderItem {
  id: string;
  product_name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  order_number: string;
  status: OrderStatus;
  total_amount: number;
  currency: string;
  customer_info: {
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
    phone?: string;
  };
  created_at: string;
  updated_at: string;
  order_items: OrderItem[];
}

export interface OrderStats {
  totalRevenue: number;
  totalOrders: number;
  avgOrderValue: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  refundedOrders: number;
  revenueByDay: { date: string; revenue: number; orders: number }[];
}

interface UseOrdersOptions {
  page?: number;
  pageSize?: number;
  status?: OrderStatus | 'ALL';
  search?: string;
  dateFrom?: string;
  dateTo?: string;
}

export const useOrders = (options: UseOrdersOptions = {}) => {
  const { page = 1, pageSize = 20, status = 'ALL', search = '', dateFrom, dateTo } = options;
  const [orders, setOrders] = useState<Order[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      let query = supabase
        .from('orders')
        .select('*, order_items(*)', { count: 'exact' })
        .order('created_at', { ascending: false })
        .range((page - 1) * pageSize, page * pageSize - 1);

      if (status !== 'ALL') query = query.eq('status', status);
      if (dateFrom) query = query.gte('created_at', dateFrom);
      if (dateTo) query = query.lte('created_at', dateTo);
      if (search) {
        query = query.or(
          `order_number.ilike.%${search}%,customer_info->>email.ilike.%${search}%,customer_info->>firstName.ilike.%${search}%,customer_info->>lastName.ilike.%${search}%`
        );
      }

      const { data, error: fetchError, count } = await query;
      if (fetchError) throw fetchError;
      setOrders((data as Order[]) || []);
      setTotalCount(count || 0);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch orders');
    } finally {
      setIsLoading(false);
    }
  }, [page, pageSize, status, search, dateFrom, dateTo]);

  useEffect(() => {
    fetchOrders();

    // Real-time subscription for new orders
    const channel = supabase
      .channel('admin-orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, fetchOrders)
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [fetchOrders]);

  const updateOrderStatus = async (orderId: string, newStatus: OrderStatus) => {
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', orderId);
    if (error) throw error;
    await fetchOrders();
  };

  return { orders, totalCount, isLoading, error, refetch: fetchOrders, updateOrderStatus };
};

export const useOrderStats = () => {
  const [stats, setStats] = useState<OrderStats>({
    totalRevenue: 0,
    totalOrders: 0,
    avgOrderValue: 0,
    pendingOrders: 0,
    completedOrders: 0,
    cancelledOrders: 0,
    refundedOrders: 0,
    revenueByDay: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      setIsLoading(true);
      try {
        const { data: orders, error: fetchError } = await supabase
          .from('orders')
          .select('id, status, total_amount, created_at');
        if (fetchError) throw fetchError;

        if (!orders) return;

        const completedOrders = orders.filter(o => o.status === 'COMPLETED');
        const totalRevenue = completedOrders.reduce((sum, o) => sum + Number(o.total_amount), 0);
        const totalOrders = orders.length;

        // Daily revenue for last 30 days
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 29);
        const revenueByDay: { [date: string]: { revenue: number; orders: number } } = {};

        for (let i = 29; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          const key = d.toISOString().split('T')[0];
          revenueByDay[key] = { revenue: 0, orders: 0 };
        }

        orders.forEach(o => {
          const date = o.created_at.split('T')[0];
          if (revenueByDay[date] && o.status === 'COMPLETED') {
            revenueByDay[date].revenue += Number(o.total_amount);
            revenueByDay[date].orders += 1;
          }
        });

        setStats({
          totalRevenue,
          totalOrders,
          avgOrderValue: completedOrders.length > 0 ? totalRevenue / completedOrders.length : 0,
          pendingOrders: orders.filter(o => o.status === 'PENDING').length,
          completedOrders: completedOrders.length,
          cancelledOrders: orders.filter(o => o.status === 'CANCELLED').length,
          refundedOrders: orders.filter(o => o.status === 'REFUNDED').length,
          revenueByDay: Object.entries(revenueByDay).map(([date, val]) => ({ date, ...val })),
        });
      } catch (err: any) {
        setError(err.message || 'Failed to fetch stats');
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { stats, isLoading, error };
};

export const useTopProducts = () => {
  const [products, setProducts] = useState<{ name: string; units: number; revenue: number }[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTopProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('order_items')
          .select('product_name, quantity, price, orders!inner(status)')
          .eq('orders.status', 'COMPLETED');

        if (error) throw error;

        const grouped: { [name: string]: { units: number; revenue: number } } = {};
        (data || []).forEach((item: any) => {
          if (!grouped[item.product_name]) {
            grouped[item.product_name] = { units: 0, revenue: 0 };
          }
          grouped[item.product_name].units += item.quantity;
          grouped[item.product_name].revenue += item.quantity * Number(item.price);
        });

        setProducts(
          Object.entries(grouped)
            .map(([name, val]) => ({ name, ...val }))
            .sort((a, b) => b.revenue - a.revenue)
        );
      } catch {
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTopProducts();
  }, []);

  return { products, isLoading };
};
