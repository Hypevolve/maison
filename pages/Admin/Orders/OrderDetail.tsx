import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, User, MapPin, Package, Clock, AlertCircle } from 'lucide-react';
import { Order, OrderStatus, useOrders } from '../../../hooks/useOrders';
import { OrderStatusBadge, STATUS_CONFIG } from '../components/OrderStatusBadge';
import { toast } from 'sonner';

import { cn } from '@/lib/utils';

interface OrderDetailProps {
  order: Order | null;
  onClose: () => void;
  onStatusChange: () => void;
}

const ORDER_STATUSES: OrderStatus[] = ['PENDING', 'COMPLETED', 'CANCELLED', 'REFUNDED'];

export const OrderDetail: React.FC<OrderDetailProps> = ({ order, onClose, onStatusChange }) => {
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const { updateOrderStatus } = useOrders({ pageSize: 1 });

  const handleStatusChange = async (newStatus: OrderStatus) => {
    if (!order || newStatus === order.status) return;
    setUpdatingStatus(true);
    try {
      await updateOrderStatus(order.id, newStatus);
      toast.success(`Status narudžbe ažuriran na ${newStatus}`);
      onStatusChange();
    } catch (err: any) {
      toast.error('Greška pri ažuriranju statusa');
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <AnimatePresence>
      {order && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]"
          />
          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed top-0 right-0 h-full w-full max-w-lg bg-maison-charcoal/95 backdrop-blur-xl border-l border-white/5 shadow-2xl z-[201] overflow-y-auto flex flex-col group/drawer"
          >

            {/* Header */}
            <div className="flex items-center justify-between p-8 border-b border-white/5 sticky top-0 bg-transparent backdrop-blur-md z-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-8 h-[1px] bg-maison-gold/40" />
                  <p className="text-[10px] uppercase tracking-ultra text-maison-gold">Upravljanje</p>
                </div>
                <h2 className="font-serif text-2xl text-maison-cream italic font-light">Narudžba #{order.order_number}</h2>
              </div>
              <button
                onClick={onClose}
                className="p-3 rounded-full hover:bg-white/5 text-maison-stone hover:text-maison-cream transition-colors border border-white/5"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 p-6 space-y-6">
              {/* Status + Date */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock size={13} className="text-maison-stone" />
                  <span className="text-[11px] text-maison-stone">
                    {new Date(order.created_at).toLocaleDateString('en-GB', {
                      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                    })}
                  </span>
                </div>
                <OrderStatusBadge status={order.status} />
              </div>

              {/* Status Change */}
              <div className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl p-6 relative group">

                <p className="text-[9px] uppercase tracking-ultra text-maison-stone mb-4">Životni ciklus</p>
                <div className="flex flex-wrap gap-2">
                  {ORDER_STATUSES.map(s => {
                    const cfg = STATUS_CONFIG[s];
                    const isActive = order.status === s;
                    return (
                      <button
                        key={s}
                        onClick={() => handleStatusChange(s)}
                        disabled={updatingStatus || isActive}
                        className={cn(
                          "px-4 py-2 text-[10px] uppercase tracking-wide rounded-full border transition-all duration-300",
                          isActive
                            ? cfg.className + ' cursor-default'
                            : 'border-white/10 text-maison-stone hover:border-white/30 hover:text-maison-cream disabled:opacity-50'
                        )}
                      >
                        {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Customer & Shipping */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl p-6 relative group">

                  <div className="flex items-center gap-2 mb-4">
                    <User size={13} className="text-maison-gold/60" />
                    <p className="text-[9px] uppercase tracking-ultra text-maison-stone">Kupac</p>
                  </div>
                  <p className="text-sm text-maison-cream font-light mb-1">
                    {order.customer_info?.firstName} {order.customer_info?.lastName}
                  </p>
                  <p className="text-[11px] text-maison-stone font-light">{order.customer_info?.email}</p>
                </div>

                <div className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl p-6 relative group">

                  <div className="flex items-center gap-2 mb-4">
                    <MapPin size={13} className="text-maison-gold/60" />
                    <p className="text-[9px] uppercase tracking-ultra text-maison-stone">Odredište</p>
                  </div>
                  <p className="text-[11px] text-maison-cream font-light leading-relaxed">
                    {order.customer_info?.address}<br />
                    {order.customer_info?.city}, {order.customer_info?.country}
                  </p>
                </div>
              </div>

              {/* Order Items */}
              <div className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl p-8 relative group">

                <div className="flex items-center gap-2 mb-6">
                  <Package size={13} className="text-maison-gold/60" />
                  <p className="text-[9px] uppercase tracking-ultra text-maison-stone">Sadržaj narudžbe</p>
                </div>
                <div className="space-y-4">
                  {order.order_items?.map(item => (
                    <div key={item.id} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] -mx-2 px-2 rounded-lg transition-colors">
                      <div className="flex-1 min-w-0 pr-4">
                        <p className="text-xs text-maison-cream font-light leading-tight">{item.product_name}</p>
                        <p className="text-[10px] text-maison-stone mt-1.5 opacity-60">Količina: {item.quantity} × {item.price.toFixed(2).replace('.', ',')} KM</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-serif text-maison-gold italic text-sm">{(item.price * item.quantity).toFixed(2).replace('.', ',')} KM</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="flex items-center justify-between pt-8 mt-4 border-t border-maison-gold/20">
                  <span className="text-[10px] uppercase tracking-ultra text-maison-stone">Konačan iznos</span>
                  <span className="font-serif text-3xl text-maison-gold italic font-light">{order.total_amount} KM</span>
                </div>
              </div>

              {/* Order ID */}
              <div className="flex items-center gap-2 py-3 px-4 bg-white/[0.02] rounded-lg border border-white/5">
                <AlertCircle size={11} className="text-maison-stone shrink-0" />
                <p className="text-[10px] text-maison-stone font-mono truncate">{order.id}</p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
