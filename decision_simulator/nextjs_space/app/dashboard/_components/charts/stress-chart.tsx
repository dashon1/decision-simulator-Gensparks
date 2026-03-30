'use client';
import { YearlySnapshot } from '@/lib/types';
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend
} from 'recharts';

interface Props {
  snapshots: YearlySnapshot[];
}

export default function StressChart({ snapshots }: Props) {
  const data = (snapshots ?? []).map((s) => ({
    year: `Yr ${s?.year ?? 0}`,
    stress: s?.stress ?? 0,
    burnout: s?.burnoutRisk ?? 0,
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 20 }}>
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
          domain={[0, 100]}
          label={{ value: 'Level (%)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 11, fill: '#94a3b8' } }}
        />
        <Tooltip
          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', fontSize: 11 }}
          labelStyle={{ color: '#94a3b8' }}
        />
        <Legend verticalAlign="top" wrapperStyle={{ fontSize: 11 }} />
        <Line type="monotone" dataKey="stress" stroke="#FF6363" strokeWidth={2} dot={false} name="Stress" />
        <Line type="monotone" dataKey="burnout" stroke="#FF9149" strokeWidth={2} dot={false} name="Burnout Risk" />
      </LineChart>
    </ResponsiveContainer>
  );
}
