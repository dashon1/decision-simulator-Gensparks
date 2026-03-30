'use client';
import { YearlySnapshot } from '@/lib/types';
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend
} from 'recharts';

interface Props {
  snapshots: YearlySnapshot[];
}

export default function LifestyleChart({ snapshots }: Props) {
  const data = (snapshots ?? []).map((s) => ({
    year: `Yr ${s?.year ?? 0}`,
    lifestyle: s?.lifestyleScore ?? 0,
    freeTime: Math.round((s?.freeTime ?? 0) * 10),
    ruin: s?.riskOfRuin ?? 0,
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
          label={{ value: 'Score', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 11, fill: '#94a3b8' } }}
        />
        <Tooltip
          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', fontSize: 11 }}
          labelStyle={{ color: '#94a3b8' }}
        />
        <Legend verticalAlign="top" wrapperStyle={{ fontSize: 11 }} />
        <Line type="monotone" dataKey="lifestyle" stroke="#A19AD3" strokeWidth={2} dot={false} name="Lifestyle" />
        <Line type="monotone" dataKey="freeTime" stroke="#80D8C3" strokeWidth={2} dot={false} name="Free Time (x10)" />
        <Line type="monotone" dataKey="ruin" stroke="#FF9898" strokeWidth={2} dot={false} name="Ruin Risk" />
      </LineChart>
    </ResponsiveContainer>
  );
}
