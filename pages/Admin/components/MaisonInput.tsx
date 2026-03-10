import React from 'react';
import { cn } from '@/lib/utils';

interface MaisonInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  containerClassName?: string;
}

export const MaisonInput = React.forwardRef<HTMLInputElement, MaisonInputProps>(
  ({ label, error, containerClassName, className, ...props }, ref) => {
    return (
      <div className={cn("flex flex-col gap-2", containerClassName)}>
        {label && (
          <label className="text-[9px] uppercase tracking-section text-maison-stone block mb-1">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full bg-transparent border-b border-white/10 py-2.5 text-sm text-maison-cream outline-none transition-all duration-500",
            "placeholder:text-maison-cream/20 hover:border-white/20 focus:border-maison-gold/60",
            error && "border-red-500/50 focus:border-red-500",
            className
          )}
          {...props}
        />
        {error && (
          <span className="text-[10px] text-red-400 mt-1 animate-in fade-in slide-in-from-top-1">
            {error}
          </span>
        )}
      </div>
    );
  }
);

MaisonInput.displayName = 'MaisonInput';
