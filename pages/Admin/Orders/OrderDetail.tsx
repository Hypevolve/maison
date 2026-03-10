import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, User, MapPin, Package, Clock, AlertCircle } from 'lucide-react';
import { Order, OrderStatus, useOrders } from '../../../hooks/useOrders';
import { OrderStatusBadge, STATUS_CONFIG } from '../components/OrderStatusBadge';
import { toast } from 'sonner';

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
      toast.success(`Order status updated to ${newStatus}`);
      onStatusChange();
    } catch (err: any) {
      toast.error('Failed to update status');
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
            className="fixed top-0 right-0 h-full w-full max-w-lg bg-maison-charcoal border-l border-white/5 shadow-2xl z-[201] overflow-y-auto flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5 sticky top-0 bg-maison-charcoal z-10">
              <div>
                <p className="text-[10px] uppercase tracking-section text-maison-gold mb-0.5">Order</p>
                <h2 className="font-serif text-xl text-maison-cream italic">#{order.order_number}</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/5 text-maison-stone hover:text-maison-cream transition-colors"
              >
                <X size={18} />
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
              <div className="bg-maison-surface border border-white/5 rounded-xl p-4">
                <p className="text-[10px] uppercase tracking-section text-maison-stone mb-3">Update Status</p>
                <div className="flex flex-wrap gap-2">
                  {ORDER_STATUSES.map(s => {
                    const cfg = STATUS_CONFIG[s];
                    const isActive = order.status === s;
                    return (
                      <button
                        key={s}
                        onClick={() => handleStatusChange(s)}
                        disabled={updatingStatus || isActive}
                        className={`px-3 py-1.5 text-[10px] uppercase tracking-wide rounded-full border transition-all ${
                          isActive
                            ? cfg.className + ' cursor-default'
                            : 'border-white/10 text-maison-stone hover:border-white/30 hover:text-maison-cream disabled:opacity-50'
                        }`}
                      >
                        {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Customer Info */}
              <div className="bg-maison-surface border border-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <User size={13} className="text-maison-gold" />
                  <p className="text-[10px] uppercase tracking-section text-maison-stone">Customer</p>
                </div>
                <p className="text-sm text-maison-cream font-medium mb-0.5">
                  {order.customer_info?.firstName} {order.customer_info?.lastName}
                </p>
                <p className="text-[11px] text-maison-stone">{order.customer_info?.email}</p>
                {order.customer_info?.phone && (
                  <p className="text-[11px] text-maison-stone mt-0.5">{order.customer_info.phone}</p>
                )}
              </div>

              {/* Shipping Address */}
              <div className="bg-maison-surface border border-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={13} className="text-maison-gold" />
                  <p className="text-[10px] uppercase tracking-section text-maison-stone">Shipping Address</p>
                </div>
                <p className="text-[11px] text-maison-cream leading-relaxed">
                  {order.customer_info?.address}<br />
                  {order.customer_info?.city} {order.customer_info?.postalCode}<br />
                  {order.customer_info?.country}
                </p>
              </div>

              {/* Order Items */}
              <div className="bg-maison-surface border border-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Package size={13} className="text-maison-gold" />
                  <p className="text-[10px] uppercase tracking-section text-maison-stone">Items</p>
                </div>
                <div className="space-y-3">
                  {order.order_items?.map(item => (
                    <div key={item.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                      <div className="flex-1 min-w-0 pr-4">
                        <p className="text-[11px] text-maison-cream leading-tight">{item.product_name}</p>
                        <p className="text-[10px] text-maison-stone mt-0.5">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[11px] text-maison-stone">{item.price} BAM × {item.quantity}</p>
                        <p className="font-serif text-maison-gold italic text-sm">{(item.price * item.quantity).toFixed(2)} BAM</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="flex items-center justify-between pt-4 mt-2 border-t border-maison-gold/20">
                  <span className="text-[10px] uppercase tracking-section text-maison-stone">Total</span>
                  <span className="font-serif text-2xl text-maison-gold italic">{order.total_amount} {order.currency}</span>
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
