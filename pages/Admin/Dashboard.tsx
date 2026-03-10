import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import {
  ShoppingCart, TrendingUp, DollarSign,
  ArrowRight, Clock,
} from 'lucide-react';
import { useOrderStats, useTopProducts, useOrders } from '../../hooks/useOrders';
import { StatCard } from './components/StatCard';
import { OrderStatusBadge } from './components/OrderStatusBadge';

const DONUT_COLORS = {
  PENDING: '#E6C68B',
  COMPLETED: '#10b981',
  CANCELLED: '#ef4444',
  REFUNDED: '#f59e0b',
};

const CustomBarTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-maison-charcoal/80 backdrop-blur-md border border-white/10 rounded-lg p-3 text-xs shadow-2xl relative">
      <p className="text-maison-stone mb-1 font-medium tracking-wide">{label}</p>
      <p className="text-maison-gold font-serif italic text-sm">{payload[0].value.toFixed(2)} BAM</p>
    </div>
  );
};

const CustomPieTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-maison-charcoal/80 backdrop-blur-md border border-white/10 rounded-lg p-3 text-xs shadow-2xl relative">
      <p className="text-maison-cream font-medium tracking-wide mb-0.5">{payload[0].name}</p>
      <p className="text-maison-stone font-light">{payload[0].value} narudžbi</p>
    </div>
  );
};

export const Dashboard: React.FC = () => {
  const { stats, isLoading: statsLoading } = useOrderStats();
  const { products, isLoading: productsLoading } = useTopProducts();
  const { orders: recentOrders, isLoading: ordersLoading } = useOrders({ pageSize: 8 });
  const donutData = useMemo(() => [
    { name: 'U obradi', value: stats.pendingOrders, fill: DONUT_COLORS.PENDING },
    { name: 'Završeno', value: stats.completedOrders, fill: DONUT_COLORS.COMPLETED },
    { name: 'Otkazano', value: stats.cancelledOrders, fill: DONUT_COLORS.CANCELLED },
    { name: 'Vraćeno', value: stats.refundedOrders, fill: DONUT_COLORS.REFUNDED },
  ].filter(d => d.value > 0), [stats]);

  const sparkRevenue = stats.revenueByDay.slice(-14).map(d => d.revenue);
  const sparkOrders = stats.revenueByDay.slice(-14).map(d => d.orders);

  // Format chart date labels
  const chartData = stats.revenueByDay.slice(-30).map(d => ({
    ...d,
    label: new Date(d.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
  }));

  return (
    <div className="space-y-12 pb-20 relative">
      {/* Header */}
      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-10 h-[1px] bg-maison-gold/40" />
          <p className="text-[10px] uppercase tracking-ultra text-maison-gold">Pregled analitike</p>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl text-maison-cream italic font-light">Nadzorna ploča</h1>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Ukupni prihod"
          value={`${stats.totalRevenue.toFixed(2)} BAM`}
          icon={<DollarSign size={18} />}
          sparklineData={sparkRevenue}
          isLoading={statsLoading}
          accent="gold"
        />
        <StatCard
          label="Ukupno narudžbi"
          value={stats.totalOrders}
          icon={<ShoppingCart size={18} />}
          sparklineData={sparkOrders}
          isLoading={statsLoading}
          accent="emerald"
        />
        <StatCard
          label="Prosječna narudžba"
          value={`${stats.avgOrderValue.toFixed(2)} BAM`}
          icon={<TrendingUp size={18} />}
          isLoading={statsLoading}
          accent="gold"
        />
        <StatCard
          label="Narudžbe u obradi"
          value={stats.pendingOrders}
          icon={<Clock size={18} />}
          isLoading={statsLoading}
          accent={stats.pendingOrders > 5 ? 'amber' : 'gold'}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Revenue Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="xl:col-span-2 bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl p-8 relative group hover:border-maison-gold/20 transition-all duration-500"
        >

          
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-[10px] uppercase tracking-ultra text-maison-stone mb-2">Tok prihoda</p>
              <h3 className="font-serif text-xl text-maison-cream italic font-light">Zadnjih 30 dana</h3>
            </div>
          </div>
          {statsLoading ? (
            <div className="h-48 animate-pulse bg-white/5 rounded-lg" />
          ) : chartData.every(d => d.revenue === 0) ? (
            <div className="h-48 flex items-center justify-center text-maison-stone text-sm">
              Još nema završenih narudžbi
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={192}>
              <BarChart data={chartData} barSize={6}>
                <XAxis
                  dataKey="label"
                  tick={{ fill: '#8C7B6E', fontSize: 9, fontFamily: 'Montserrat' }}
                  axisLine={false}
                  tickLine={false}
                  interval={4}
                />
                <YAxis
                  tick={{ fill: '#8C7B6E', fontSize: 9, fontFamily: 'Montserrat' }}
                  axisLine={false}
                  tickLine={false}
                  width={48}
                  tickFormatter={v => `${v}`}
                />
                <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                <Bar dataKey="revenue" fill="#E6C68B" radius={[3, 3, 0, 0]} fillOpacity={0.85} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </motion.div>

        {/* Order Status Donut */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl p-8 relative group hover:border-maison-gold/20 transition-all duration-500"
        >

          
          <p className="text-[10px] uppercase tracking-ultra text-maison-stone mb-2">Distribucija</p>
          <h3 className="font-serif text-xl text-maison-cream italic font-light mb-6">Status narudžbi</h3>

          {statsLoading ? (
            <div className="h-40 animate-pulse bg-white/5 rounded-full mx-auto w-40" />
          ) : donutData.length === 0 ? (
            <div className="h-40 flex items-center justify-center text-maison-stone text-sm">Još nema narudžbi</div>
          ) : (
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={48}
                  outerRadius={72}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {donutData.map((entry, i) => (
                    <Cell key={`cell-${i}`} fill={entry.fill} fillOpacity={0.85} />
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          )}

          {/* Legend */}
          <div className="space-y-2 mt-2">
            {Object.entries(DONUT_COLORS).map(([status, color]) => {
              const count = stats[`${status.toLowerCase()}Orders` as keyof typeof stats] as number;
              return count > 0 ? (
                <div key={status} className="flex items-center justify-between text-[10px]">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                    <span className="text-maison-stone capitalize">{status === 'PENDING' ? 'U obradi' : status === 'COMPLETED' ? 'Završeno' : status === 'CANCELLED' ? 'Otkazano' : 'Vraćeno'}</span>
                  </div>
                  <span className="text-maison-cream font-medium">{count}</span>
                </div>
              ) : null;
            })}
          </div>
        </motion.div>
      </div>

      {/* Bottom Row: Top Products + Recent Orders */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Top Products */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl p-8 relative group hover:border-maison-gold/20 transition-all duration-500"
        >

          
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-[10px] uppercase tracking-ultra text-maison-stone mb-2">Zalihe</p>
              <h3 className="font-serif text-xl text-maison-cream italic font-light">Najbolji proizvodi</h3>
            </div>
            <Link to="/admin/products" className="text-[10px] uppercase tracking-section text-maison-gold hover:text-white transition-colors flex items-center gap-1">
              Vidi sve <ArrowRight size={10} />
            </Link>
          </div>

          {productsLoading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="animate-pulse h-10 bg-white/5 rounded" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <p className="text-maison-stone text-sm text-center py-8">Još nema podataka o prodaji</p>
          ) : (
            <div className="space-y-4">
              {products.map((p, i) => (
                <div key={p.name} className="flex items-center gap-4 py-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] -mx-4 px-4 rounded-lg transition-all">
                  <span className="text-[10px] font-medium text-maison-gold w-4 opacity-40">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-maison-cream font-light truncate tracking-wide">{p.name}</p>
                    <p className="text-[9px] uppercase tracking-ultra text-maison-stone mt-1">{p.units} prodanih jedinica</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-serif text-maison-gold italic text-base">{p.revenue.toFixed(0)}</span>
                    <span className="text-[9px] text-maison-stone ml-1">BAM</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="bg-maison-surface/40 backdrop-blur-sm border border-white/5 rounded-xl p-8 relative group hover:border-maison-gold/20 transition-all duration-500"
        >

          
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-[10px] uppercase tracking-ultra text-maison-stone mb-2">Aktivnost</p>
              <h3 className="font-serif text-xl text-maison-cream italic font-light">Nedavne narudžbe</h3>
            </div>
            <Link to="/admin/orders" className="text-[10px] uppercase tracking-section text-maison-gold hover:text-white transition-colors flex items-center gap-1">
              Vidi sve <ArrowRight size={10} />
            </Link>
          </div>

          {ordersLoading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="animate-pulse h-10 bg-white/5 rounded" />
              ))}
            </div>
          ) : recentOrders.length === 0 ? (
            <p className="text-maison-stone text-sm text-center py-8">Još nema narudžbi</p>
          ) : (
            <div className="space-y-2">
              {recentOrders.slice(0, 8).map(order => (
                <Link
                  key={order.id}
                  to="/admin/orders"
                  state={{ openOrder: order.id }}
                  className="flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-white/5 transition-colors group"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] text-maison-cream font-medium group-hover:text-maison-gold transition-colors">
                      #{order.order_number}
                    </p>
                    <p className="text-[10px] text-maison-stone truncate">
                      {order.customer_info?.firstName} {order.customer_info?.lastName}
                    </p>
                  </div>
                  <OrderStatusBadge status={order.status} size="sm" />
                  <span className="font-serif text-maison-gold italic text-sm shrink-0">{order.total_amount} BAM</span>
                </Link>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
