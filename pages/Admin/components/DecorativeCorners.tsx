import React from 'react';
import { cn } from '@/lib/utils';

interface DecorativeCornersProps {
  className?: string;
  size?: number | string;
  thickness?: number | string;
  color?: string;
}

export const DecorativeCorners: React.FC<DecorativeCornersProps> = ({
  className,
  size = 24,
  thickness = 1,
  color = 'border-maison-gold/30',
}) => {
  const cornerStyle = {
    width: typeof size === 'number' ? `${size}px` : size,
    height: typeof size === 'number' ? `${size}px` : size,
    borderWidth: typeof thickness === 'number' ? `${thickness}px` : thickness,
  };

  return (
    <div className={cn("absolute inset-0 pointer-events-none select-none", className)}>
      {/* Top Left */}
      <div 
        className={cn("absolute top-0 left-0 border-t border-l", color)} 
        style={cornerStyle}
      />
      {/* Top Right */}
      <div 
        className={cn("absolute top-0 right-0 border-t border-r", color)} 
        style={cornerStyle}
      />
      {/* Bottom Left */}
      <div 
        className={cn("absolute bottom-0 left-0 border-b border-l", color)} 
        style={cornerStyle}
      />
      {/* Bottom Right */}
      <div 
        className={cn("absolute bottom-0 right-0 border-b border-r", color)} 
        style={cornerStyle}
      />
    </div>
  );
};
