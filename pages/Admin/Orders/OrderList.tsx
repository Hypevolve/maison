import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Download, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { useOrders, OrderStatus, Order } from '../../../hooks/useOrders';
import { OrderStatusBadge } from '../components/OrderStatusBadge';
import { OrderDetail } from './OrderDetail';
import { MaisonInput } from '../components/MaisonInput';


const PAGE_SIZE = 20;
const STATUSES: (OrderStatus | 'ALL')[] = ['ALL', 'PENDING', 'COMPLETED', 'CANCELLED', 'REFUNDED'];

const exportCSV = (orders: Order[]) => {
  const rows = [
    ['Broj narudžbe', 'Datum', 'Kupac', 'Email', 'Grad', 'Artikli', 'Ukupno (BAM)', 'Status'],
    ...orders.map(o => [
      o.order_number,
      new Date(o.created_at).toLocaleDateString('en-GB'),
      `${o.customer_info?.firstName} ${o.customer_info?.lastName}`,
      o.customer_info?.email,
      o.customer_info?.city,
      o.order_items?.reduce((sum, i) => sum + i.quantity, 0) ?? 0,
      o.total_amount,
      o.status,
    ]),
  ];
  const csv = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `maison-narudzbe-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};


export const OrderList: React.FC = () => {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<OrderStatus | 'ALL'>('ALL');
  const [search, setSearch] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const { orders, totalCount, isLoading, error, refetch } = useOrders({
    page, pageSize: PAGE_SIZE, status, search, dateFrom, dateTo,
  });

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  const handleStatusFilter = (s: OrderStatus | 'ALL') => {
    setStatus(s);
    setPage(1);
  };

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-8 h-[1px] bg-maison-gold/40" />
            <p className="text-[10px] uppercase tracking-ultra text-maison-stone">Trgovina</p>
          </div>
          <h1 className="font-serif text-4xl text-maison-cream italic font-light">Narudžbe</h1>
        </div>
        <button
          onClick={() => exportCSV(orders)}
          className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-lg text-[10px] uppercase tracking-section text-maison-stone hover:text-maison-cream hover:border-white/30 transition-colors"
        >
          <Download size={13} />
          Izvoz CSV
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-end gap-6 bg-maison-surface/30 backdrop-blur-sm border border-white/5 rounded-xl p-8 relative group hover:border-maison-gold/10 transition-all duration-500">

        
        {/* Search */}
        <div className="flex-1 max-w-sm">
          <MaisonInput
            value={search}
            onChange={handleSearch}
            placeholder="Traži broj, ime, email..."
            label="Pretraga"
            className="pl-0"
          />
        </div>

        {/* Date range */}
        <div className="flex gap-4">
          <MaisonInput
            type="date"
            value={dateFrom}
            onChange={e => { setDateFrom(e.target.value); setPage(1); }}
            label="Od"
            className="[color-scheme:dark]"
          />
          <MaisonInput
            type="date"
            value={dateTo}
            onChange={e => { setDateTo(e.target.value); setPage(1); }}
            label="Do"
            className="[color-scheme:dark]"
          />
        </div>
      </div>

      {/* Status Tabs */}
      <div className="flex gap-1 border-b border-white/5 pb-0 mb-4">
        {STATUSES.map(s => (
          <button
            key={s}
            onClick={() => handleStatusFilter(s)}
            className={`px-4 py-2.5 text-[10px] uppercase tracking-section transition-all border-b-2 -mb-px ${
              status === s
                ? 'border-maison-gold text-maison-gold'
                : 'border-transparent text-maison-stone hover:text-maison-cream'
            }`}
          >
            {s === 'ALL' ? 'Sve narudžbe' : s === 'PENDING' ? 'U obradi' : s === 'COMPLETED' ? 'Završeno' : s === 'CANCELLED' ? 'Otkazano' : 'Vraćeno'}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="text-[10px] text-maison-stone">
        {isLoading ? 'Učitavanje...' : `Pronađeno narudžbi: ${totalCount}`}
      </p>

      {/* Error */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-red-300 text-xs">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl overflow-hidden relative group hover:border-maison-gold/10 transition-all duration-500">

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.01]">
                {['Broj narudžbe', 'Datum', 'Kupac', 'Artikli', 'Iznos', 'Status', ''].map(col => (
                  <th key={col} className="px-6 py-5 text-left text-[9px] uppercase tracking-ultra text-maison-stone font-medium first:pl-8 last:pr-8">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                [...Array(8)].map((_, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0">
                    {[...Array(7)].map((_, j) => (
                      <td key={j} className="px-5 py-4 first:pl-6 last:pr-6">
                        <div className="h-3 bg-white/5 rounded animate-pulse w-20" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-16 text-center text-maison-stone text-sm">
                    Nema pronađenih narudžbi
                  </td>
                </tr>
              ) : (
                orders.map((order, i) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                    onClick={() => setSelectedOrder(order)}
                    className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] cursor-pointer group transition-colors"
                  >
                    <td className="px-5 py-4 pl-6">
                      <span className="text-[11px] font-medium text-maison-cream group-hover:text-maison-gold transition-colors">
                        #{order.order_number}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-[11px] text-maison-stone">
                        {new Date(order.created_at).toLocaleDateString('en-GB', {
                          day: '2-digit', month: 'short', year: 'numeric',
                        })}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-[11px] text-maison-cream">
                        {order.customer_info?.firstName} {order.customer_info?.lastName}
                      </p>
                      <p className="text-[10px] text-maison-stone mt-0.5">{order.customer_info?.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-[11px] text-maison-stone">
                        {order.order_items?.reduce((s, i) => s + i.quantity, 0) ?? 0} artikal(a)
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-serif text-maison-gold italic">{order.total_amount} {order.currency}</span>
                    </td>
                    <td className="px-5 py-4">
                      <OrderStatusBadge status={order.status} size="sm" />
                    </td>
                    <td className="px-5 py-4 pr-6">
                      <span className="text-[10px] text-maison-stone group-hover:text-maison-gold transition-colors">
                        Pregled →
                      </span>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-white/5">
            <span className="text-[10px] text-maison-stone">
              Stranica {page} od {totalPages}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-1.5 rounded border border-white/10 text-maison-stone hover:text-maison-cream hover:border-white/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-1.5 rounded border border-white/10 text-maison-stone hover:text-maison-cream hover:border-white/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Order Detail Drawer */}
      <OrderDetail
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onStatusChange={() => { refetch(); setSelectedOrder(null); }}
      />
    </div>
  );
};
