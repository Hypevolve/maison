import React from 'react';
import { motion } from 'framer-motion';
import { Package, TrendingUp, ShoppingCart } from 'lucide-react';
import { PRODUCTS } from '../../../constants';
import { useTopProducts } from '../../../hooks/useOrders';

export const ProductList: React.FC = () => {
  const { products: salesData, isLoading } = useTopProducts();

  const getSalesData = (productName: string) => {
    return salesData.find(p =>
      p.name.toLowerCase().includes(productName.toLowerCase().split('—')[0].trim().toLowerCase()) ||
      productName.toLowerCase().includes(p.name.toLowerCase().split('—')[0].trim().toLowerCase()) ||
      p.name === productName
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <p className="text-[10px] uppercase tracking-section text-maison-gold mb-2">Shop</p>
        <h1 className="font-serif text-3xl text-maison-cream italic">Products</h1>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Products', value: PRODUCTS.length, icon: <Package size={15} /> },
          {
            label: 'Total Units Sold',
            value: isLoading ? '—' : salesData.reduce((s, p) => s + p.units, 0),
            icon: <ShoppingCart size={15} />,
          },
          {
            label: 'Product Revenue',
            value: isLoading ? '—' : `${salesData.reduce((s, p) => s + p.revenue, 0).toFixed(0)} BAM`,
            icon: <TrendingUp size={15} />,
          },
        ].map(({ label, value, icon }) => (
          <div key={label} className="bg-maison-surface border border-white/5 rounded-xl p-4 flex items-center gap-4">
            <span className="text-maison-gold">{icon}</span>
            <div>
              <p className="text-[9px] uppercase tracking-section text-maison-stone">{label}</p>
              <p className="font-serif text-xl text-maison-cream italic mt-0.5">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
        {PRODUCTS.map((product, i) => {
          const sales = getSalesData(product.name);
          const revenue = sales?.revenue ?? 0;
          const units = sales?.units ?? 0;

          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className="bg-maison-surface border border-white/5 rounded-xl overflow-hidden hover:border-maison-gold/20 transition-colors duration-300 group"
            >
              {/* Product Image */}
              <div className="h-44 bg-maison-dark overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain object-center p-6 opacity-80 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                />
                {product.isLimited && (
                  <div className="absolute top-3 right-3 bg-maison-gold/10 border border-maison-gold/30 rounded-full px-2 py-0.5">
                    <span className="text-[9px] uppercase tracking-section text-maison-gold">Limited</span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-5">
                <p className="text-[9px] uppercase tracking-section text-maison-gold/70 mb-1">{product.category}</p>
                <h3 className="font-serif text-base text-maison-cream italic leading-snug mb-4">{product.name}</h3>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 py-3 border-t border-b border-white/5">
                  <div className="text-center">
                    <p className="text-[9px] uppercase tracking-section text-maison-stone mb-1">Price</p>
                    <p className="font-serif text-maison-gold italic">{product.price} BAM</p>
                  </div>
                  <div className="text-center border-x border-white/5">
                    <p className="text-[9px] uppercase tracking-section text-maison-stone mb-1">Units Sold</p>
                    {isLoading ? (
                      <div className="h-4 bg-white/5 rounded animate-pulse mx-auto w-8" />
                    ) : (
                      <p className="font-serif text-maison-cream italic">{units}</p>
                    )}
                  </div>
                  <div className="text-center">
                    <p className="text-[9px] uppercase tracking-section text-maison-stone mb-1">Revenue</p>
                    {isLoading ? (
                      <div className="h-4 bg-white/5 rounded animate-pulse mx-auto w-12" />
                    ) : (
                      <p className="font-serif text-maison-gold italic">{revenue > 0 ? `${revenue.toFixed(0)}` : '—'}</p>
                    )}
                  </div>
                </div>

                {/* Features */}
                {product.features && (
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {product.features.map(f => (
                      <span key={f} className="text-[9px] tracking-wide text-maison-stone border border-white/10 rounded-full px-2 py-0.5">
                        {f}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
