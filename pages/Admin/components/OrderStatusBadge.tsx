import React from 'react';
import { OrderStatus } from '../../../hooks/useOrders';

const STATUS_CONFIG: Record<OrderStatus | 'ALL', { label: string; className: string }> = {
  ALL: { label: 'Sve', className: 'bg-white/5 text-maison-cream border border-white/5' },
  PENDING: { label: 'U obradi', className: 'bg-[#E6C68B]/10 text-[#E6C68B]/90 border border-[#E6C68B]/20' },
  COMPLETED: { label: 'Završeno', className: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15' },
  CANCELLED: { label: 'Otkazano', className: 'bg-rose-500/10 text-rose-400 border border-rose-500/15' },
  REFUNDED: { label: 'Vraćeno', className: 'bg-amber-500/10 text-amber-400 border border-amber-500/15' },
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
