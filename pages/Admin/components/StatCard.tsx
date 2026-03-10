import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { SparklineChart } from './SparklineChart';

interface StatCardProps {
  label: string;
  value: string | number;
  delta?: number | null;
  deltaLabel?: string;
  icon: React.ReactNode;
  sparklineData?: number[];
  isLoading?: boolean;
  accent?: 'gold' | 'emerald' | 'amber' | 'red';
}

const ACCENT_CLASSES = {
  gold: { icon: 'text-maison-gold', glow: 'shadow-[0_0_20px_rgba(230,198,139,0.08)]', sparkColor: '#E6C68B' },
  emerald: { icon: 'text-emerald-400', glow: 'shadow-[0_0_20px_rgba(52,211,153,0.08)]', sparkColor: '#34d399' },
  amber: { icon: 'text-amber-400', glow: 'shadow-[0_0_20px_rgba(251,191,36,0.08)]', sparkColor: '#fbbf24' },
  red: { icon: 'text-red-400', glow: 'shadow-[0_0_20px_rgba(248,113,113,0.08)]', sparkColor: '#f87171' },
};

export const StatCard: React.FC<StatCardProps> = ({
  label, value, delta, deltaLabel, icon, sparklineData, isLoading = false, accent = 'gold',
}) => {
  const accentCls = ACCENT_CLASSES[accent];
  const deltaPositive = delta !== null && delta !== undefined && delta > 0;
  const deltaNeutral = delta === 0 || delta === null || delta === undefined;

  if (isLoading) {
    return (
      <div className="bg-maison-surface border border-white/5 rounded-xl p-6 animate-pulse">
        <div className="h-3 bg-white/5 rounded w-24 mb-4" />
        <div className="h-8 bg-white/5 rounded w-32 mb-2" />
        <div className="h-3 bg-white/5 rounded w-16" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-maison-surface border border-white/5 rounded-xl p-6 relative overflow-hidden group hover:border-maison-gold/20 transition-colors duration-300 ${accentCls.glow}`}
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-[10px] uppercase tracking-section text-maison-stone font-medium">{label}</span>
        <span className={`${accentCls.icon} opacity-60 group-hover:opacity-100 transition-opacity`}>{icon}</span>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="font-serif text-3xl text-maison-cream italic mb-1">{value}</p>
          {delta !== null && delta !== undefined && (
            <div className={`flex items-center gap-1 text-[10px] font-medium ${
              deltaNeutral ? 'text-maison-stone' : deltaPositive ? 'text-emerald-400' : 'text-red-400'
            }`}>
              {deltaNeutral ? <Minus size={10} /> : deltaPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              <span>{deltaNeutral ? '—' : `${deltaPositive ? '+' : ''}${delta}%`}</span>
              {deltaLabel && <span className="text-maison-stone font-normal ml-1">{deltaLabel}</span>}
            </div>
          )}
        </div>
        {sparklineData && sparklineData.length > 0 && (
          <SparklineChart data={sparklineData} color={accentCls.sparkColor} />
        )}
      </div>
    </motion.div>
  );
};
