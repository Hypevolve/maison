import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { SparklineChart } from './SparklineChart';

import { cn } from '@/lib/utils';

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
  gold: { icon: 'text-maison-gold', glow: 'shadow-[0_0_20px_rgba(230,198,139,0.05)]', sparkColor: '#E6C68B' },
  emerald: { icon: 'text-emerald-400', glow: 'shadow-[0_0_20px_rgba(52,211,153,0.05)]', sparkColor: '#34d399' },
  amber: { icon: 'text-amber-400', glow: 'shadow-[0_0_20px_rgba(251,191,36,0.05)]', sparkColor: '#fbbf24' },
  red: { icon: 'text-red-400', glow: 'shadow-[0_0_20px_rgba(248,113,113,0.05)]', sparkColor: '#f87171' },
};

export const StatCard: React.FC<StatCardProps> = ({
  label, value, delta, deltaLabel, icon, sparklineData, isLoading = false, accent = 'gold',
}) => {
  const accentCls = ACCENT_CLASSES[accent];
  const deltaPositive = delta !== null && delta !== undefined && delta > 0;
  const deltaNeutral = delta === 0 || delta === null || delta === undefined;

  if (isLoading) {
    return (
      <div className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl p-6 animate-pulse">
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
      className={cn(
        "bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl p-7 relative overflow-hidden group hover:border-maison-gold/20 transition-all duration-500",
        accentCls.glow
      )}
    >

      
      <div className="flex items-start justify-between mb-5">
        <span className="text-[9px] uppercase tracking-section text-maison-stone font-medium">{label}</span>
        <span className={cn(accentCls.icon, "opacity-40 group-hover:opacity-100 transition-opacity duration-500")}>{icon}</span>
      </div>

      <div className="flex items-end justify-between relative z-10">
        <div className="flex flex-col">
          <p className="font-serif text-3xl text-maison-cream font-light italic mb-1">{value}</p>
          {delta !== null && delta !== undefined && (
            <div className={cn(
                "flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-medium",
                deltaNeutral ? 'text-maison-stone' : deltaPositive ? 'text-emerald-400' : 'text-red-400'
            )}>
              {deltaNeutral ? <Minus size={10} /> : deltaPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              <span>{deltaNeutral ? '—' : `${deltaPositive ? '+' : ''}${delta}%`}</span>
              {deltaLabel && <span className="text-maison-stone font-normal ml-0.5 normal-case">{deltaLabel}</span>}
            </div>
          )}
        </div>
        {sparklineData && sparklineData.length > 0 && (
          <div className="opacity-60 group-hover:opacity-100 transition-opacity duration-500">
            <SparklineChart data={sparklineData} color={accentCls.sparkColor} />
          </div>
        )}
      </div>
    </motion.div>
  );
};
