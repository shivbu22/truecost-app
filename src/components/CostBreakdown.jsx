import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, IndianRupee, PieChart } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useCountUp } from '../hooks/useCountUp';

const COLORS = {
  principal: '#6C63FF',
  interest: '#FBBF24',
  fees: '#FF4D6D',
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name, value } = payload[0].payload;
    return (
      <div style={{
        background: 'rgba(22, 26, 34, 0.9)',
        backdropFilter: 'blur(12px)',
        borderRadius: 'var(--radius-sm)',
        padding: '10px 14px',
        boxShadow: 'var(--shadow-floating)',
      }}>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
          {name}
        </p>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          ₹{value?.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

export default function CostBreakdown({ data, accentClass = '' }) {
  const { total_cost } = data;
  const { ref, isVisible } = useScrollReveal();
  const grandTotal = useCountUp(total_cost.grand_total || 0, isVisible, 1400);

  const chartData = [
    { name: 'Principal', value: total_cost.principal, color: COLORS.principal },
    { name: 'Interest', value: total_cost.interest, color: COLORS.interest },
    { name: 'Fees & Charges', value: total_cost.fees, color: COLORS.fees },
  ];

  const extraCost = total_cost.grand_total - total_cost.principal;
  const extraPercent = total_cost.principal > 0
    ? ((extraCost / total_cost.principal) * 100).toFixed(1)
    : 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-card ${accentClass}`}
      style={{ padding: '28px' }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: 'var(--radius-sm)',
            background: 'var(--surface-3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <PieChart size={18} color="var(--accent)" />
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              True Cost Breakdown
            </h3>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Principal vs hidden costs
            </span>
          </div>
        </div>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isVisible ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.5, type: 'spring', stiffness: 400, damping: 15 }}
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '6px 14px',
            background: 'var(--danger-muted)',
            borderRadius: 'var(--radius-full)',
            border: '1px solid rgba(255, 77, 109, 0.2)',
          }}
        >
          <TrendingUp size={14} color="var(--danger)" />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.8125rem', fontWeight: 700, color: 'var(--danger)' }}>
            +{extraPercent}% extra
          </span>
        </motion.div>
      </div>

      {/* Grand Total Hero — Animated Counter with 3D entrance */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0, rotateX: -10 }}
        animate={isVisible ? { scale: 1, opacity: 1, rotateX: 0 } : {}}
        transition={{ delay: 0.4, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        style={{
          textAlign: 'center',
          padding: '28px',
          background: 'var(--surface-2)',
          borderRadius: 'var(--radius-lg)',
          marginBottom: '24px',
          position: 'relative',
          overflow: 'hidden',
          transformOrigin: 'top center',
        }}
      >
        {/* Decorative ring */}
        <div style={{
          position: 'absolute', top: '-40px', right: '-40px',
          width: '120px', height: '120px', borderRadius: '50%',
          border: '1px solid rgba(108, 99, 255, 0.08)',
          pointerEvents: 'none',
        }} />

        <div style={{
          fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)',
          textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px',
        }}>
          Grand Total Payable
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: '2.75rem', fontWeight: 800,
          background: 'linear-gradient(135deg, #6C63FF 0%, var(--accent) 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          lineHeight: 1.1,
        }}>
          ₹{grandTotal.toLocaleString()}
        </div>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px',
        }}>
          EMI: ₹{data.emi?.toLocaleString()} × {data.tenure_months} months
        </div>
      </motion.div>

      {/* Bar Chart */}
      <div style={{ width: '100%', height: '180px', marginBottom: '20px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barCategoryGap="20%">
            <XAxis dataKey="name" axisLine={false} tickLine={false}
              tick={{ fill: 'var(--text-secondary)', fontSize: 12, fontFamily: 'Inter' }} />
            <YAxis axisLine={false} tickLine={false}
              tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]} animationDuration={1000} animationBegin={400}>
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap' }}>
        {chartData.map((item) => (
          <motion.div
            key={item.name}
            whileHover={{ scale: 1.05, y: -2 }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'default' }}
          >
            <div style={{ width: '10px', height: '10px', borderRadius: '3px', background: item.color }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {item.name}: ₹{item.value?.toLocaleString()}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
