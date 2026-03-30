'use client';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell
} from 'recharts';

interface Props {
  percentiles?: {
    p10: number;
    p25: number;
    p50: number;
    p75: number;
    p90: number;
  };
}

const COLORS = ['#FF6363', '#FF9149', '#60B5FF', '#80D8C3', '#A19AD3'];

export default function PercentileChart({ percentiles }: Props) {
  const data = [
    { name: '10th', value: percentiles?.p10 ?? 0 },
    { name: '25th', value: percentiles?.p25 ?? 0 },
    { name: '50th (Median)', value: percentiles?.p50 ?? 0 },
    { name: '75th', value: percentiles?.p75 ?? 0 },
    { name: '90th', value: percentiles?.p90 ?? 0 },
  ];

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 20 }}>
        <XAxis
          dataKey="name"
          tickLine={false}
          tick={{ fontSize: 10, fill: '#94a3b8' }}
          label={{ value: 'Percentile', position: 'insideBottom', offset: -15, style: { textAnchor: 'middle', fontSize: 11, fill: '#94a3b8' } }}
        />
        <YAxis
          tickLine={false}
          tick={{ fontSize: 10, fill: '#94a3b8' }}
          tickFormatter={(v: number) => `$${(v / 1000)?.toFixed?.(0) ?? '0'}k`}
          label={{ value: 'Wealth', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 11, fill: '#94a3b8' } }}
        />
        <Tooltip
          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', fontSize: 11 }}
          labelStyle={{ color: '#94a3b8' }}
          formatter={(v: number) => [`$${v?.toLocaleString?.() ?? '0'}`, 'Wealth']}
        />
        <Bar dataKey="value" radius={[6, 6, 0, 0]}>
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS?.[index] ?? '#60B5FF'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
