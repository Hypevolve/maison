import React from 'react';
import { OrderStatus } from '../../../hooks/useOrders';

const STATUS_CONFIG: Record<OrderStatus | 'ALL', { label: string; className: string }> = {
  ALL: { label: 'All', className: 'bg-white/10 text-maison-cream' },
  PENDING: { label: 'Pending', className: 'bg-maison-gold/15 text-maison-gold border border-maison-gold/20' },
  COMPLETED: { label: 'Completed', className: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20' },
  CANCELLED: { label: 'Cancelled', className: 'bg-red-500/15 text-red-400 border border-red-500/20' },
  REFUNDED: { label: 'Refunded', className: 'bg-amber-500/15 text-amber-400 border border-amber-500/20' },
};

interface OrderStatusBadgeProps {
  status: OrderStatus;
  size?: 'sm' | 'md';
}

export const OrderStatusBadge: React.FC<OrderStatusBadgeProps> = ({ status, size = 'md' }) => {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.PENDING;
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium tracking-wide ${config.className} ${
        size === 'sm' ? 'px-2 py-0.5 text-[9px]' : 'px-2.5 py-1 text-[10px]'
      }`}
    >
      {config.label}
    </span>
  );
};

export { STATUS_CONFIG };
