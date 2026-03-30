'use client';
import { YearlySnapshot } from '@/lib/types';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip
} from 'recharts';

interface Props {
  snapshots: YearlySnapshot[];
}

export default function WealthChart({ snapshots }: Props) {
  const data = (snapshots ?? []).map((s) => ({
    year: `Yr ${s?.year ?? 0}`,
    wealth: s?.wealth ?? 0,
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 20 }}>
        <XAxis
          dataKey="year"
          tickLine={false}
          tick={{ fontSize: 10, fill: '#94a3b8' }}
          interval="preserveStartEnd"
          label={{ value: 'Year', position: 'insideBottom', offset: -15, style: { textAnchor: 'middle', fontSize: 11, fill: '#94a3b8' } }}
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
        <Area
          type="monotone"
          dataKey="wealth"
          stroke="#60B5FF"
          fill="#60B5FF"
          fillOpacity={0.15}
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
