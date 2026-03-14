import React from 'react';
import { motion } from 'framer-motion';
import { Package, TrendingUp, ShoppingCart } from 'lucide-react';
import { PRODUCTS } from '../../../constants';
import { useTopProducts } from '../../../hooks/useOrders';
import { MaisonInput } from '../components/MaisonInput';

export const ProductList: React.FC = () => {
  const { products: salesData, isLoading } = useTopProducts();

  const [search, setSearch] = React.useState('');
  const filteredProducts = PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.category.toLowerCase().includes(search.toLowerCase())
  );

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
      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-10 h-[1px] bg-maison-gold/40" />
          <p className="text-[10px] uppercase tracking-ultra text-maison-gold">Zalihe</p>
        </div>
        <h1 className="font-serif text-4xl text-maison-cream italic font-light">Proizvodi</h1>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Ukupno proizvoda', value: PRODUCTS.length, icon: <Package size={15} /> },
          {
            label: 'Ukupno prodanih jedinica',
            value: isLoading ? '—' : salesData.reduce((s, p) => s + p.units, 0),
            icon: <ShoppingCart size={15} />,
          },
          {
            label: 'Prihod od proizvoda',
            value: isLoading ? '—' : `${salesData.reduce((s, p) => s + p.revenue, 0).toFixed(0)} KM`,
            icon: <TrendingUp size={15} />,
          },
        ].map(({ label, value, icon }) => (
          <div key={label} className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl p-8 flex items-center gap-6 relative group hover:border-maison-gold/10 transition-all duration-500">

            <span className="text-maison-gold p-4 rounded-xl bg-maison-gold/5 border border-maison-gold/5 group-hover:border-maison-gold/20 transition-all duration-500">{icon}</span>
            <div>
              <p className="text-[9px] uppercase tracking-ultra text-maison-stone mb-1.5">{label}</p>
              <p className="font-serif text-3xl text-maison-cream italic font-light tracking-tight">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="bg-maison-surface/30 backdrop-blur-sm border border-white/5 rounded-xl p-8 relative group hover:border-maison-gold/10 transition-all duration-500">

        <div className="max-w-md">
          <MaisonInput
            label="Pretraga zaliha"
            placeholder="Filtriraj po imenu ili kategoriji..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProducts.map((product, i) => {
          const sales = getSalesData(product.name);
          const revenue = sales?.revenue ?? 0;
          const units = sales?.units ?? 0;

          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl overflow-hidden hover:border-maison-gold/20 transition-all duration-500 group relative"
            >

              {/* Product Image */}
              <div className="h-48 bg-maison-dark overflow-hidden relative border-b border-white/5">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain object-center p-8 opacity-90 group-hover:opacity-100 group-hover:scale-[1.05] transition-all duration-700"
                />
                {product.isLimited && (
                  <div className="absolute top-3 right-3 bg-maison-gold/10 border border-maison-gold/30 rounded-full px-2 py-0.5">
                    <span className="text-[9px] uppercase tracking-section text-maison-gold">Ograničeno</span>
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
                    <p className="text-[9px] uppercase tracking-section text-maison-stone mb-1">Cijena</p>
                    <p className="font-serif text-maison-gold italic">{product.price.toFixed(2).replace('.', ',')} KM</p>
                  </div>
                  <div className="text-center border-x border-white/5">
                    <p className="text-[9px] uppercase tracking-section text-maison-stone mb-1">Prodano jedinica</p>
                    {isLoading ? (
                      <div className="h-4 bg-white/5 rounded animate-pulse mx-auto w-8" />
                    ) : (
                      <p className="font-serif text-maison-cream italic">{units}</p>
                    )}
                  </div>
                  <div className="text-center">
                    <p className="text-[9px] uppercase tracking-ultra text-maison-stone mb-1.5 opacity-60">Prihod</p>
                    {isLoading ? (
                      <div className="h-4 bg-white/5 rounded animate-pulse mx-auto w-12" />
                    ) : (
                      <p className="font-serif text-maison-gold italic text-base">{revenue > 0 ? `${revenue.toFixed(0)}` : '—'}</p>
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
