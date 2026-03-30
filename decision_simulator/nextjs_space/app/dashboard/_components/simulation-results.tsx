'use client';
import { useState, useEffect, useRef } from 'react';
import { SimulationResultData, PathResult } from '@/lib/types';
import {
  TrendingUp, Brain, Heart, Clock, AlertTriangle, Trophy,
  BarChart3, Activity, Flame, Shield, Star
} from 'lucide-react';
import { motion } from 'framer-motion';
import WealthChart from './charts/wealth-chart';
import StressChart from './charts/stress-chart';
import PercentileChart from './charts/percentile-chart';
import LifestyleChart from './charts/lifestyle-chart';

interface Props {
  results: SimulationResultData;
}

function AnimatedNumber({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let frame: number;
    const duration = 1200;
    const start = performance.now();
    const startVal = 0;
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(startVal + (value - startVal) * eased));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <span ref={ref}>{prefix}{display?.toLocaleString?.() ?? '0'}{suffix}</span>;
}

export default function SimulationResults({ results }: Props) {
  const paths = results?.paths ?? [];
  const [selectedPath, setSelectedPath] = useState(0);
  const currentPath = paths?.[selectedPath];

  if (paths.length === 0) return null;

  const getColor = (type: string) => type === 'job' ? 'emerald' : 'amber';

  return (
    <div className="space-y-6">
      {/* Best Path Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-5 flex items-center gap-4"
      >
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center flex-shrink-0">
          <Trophy className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-sm text-blue-300 font-medium">Recommended Path</p>
          <p className="text-xl font-bold text-white">{results?.bestPath ?? 'N/A'}</p>
          <p className="text-xs text-slate-400 mt-0.5">Based on wealth projection, lifestyle quality, and risk analysis</p>
        </div>
      </motion.div>

      {/* Path Selector */}
      {paths.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {paths.map((path, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedPath(idx)}
              className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
                selectedPath === idx
                  ? path?.type === 'job'
                    ? 'bg-emerald-600/20 text-emerald-400 shadow-md shadow-emerald-500/10'
                    : 'bg-amber-600/20 text-amber-400 shadow-md shadow-amber-500/10'
                  : 'bg-slate-700/50 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {path?.type === 'job' ? (
                <BriefcaseIcon />
              ) : (
                <LightbulbIcon />
              )}
              {path?.pathName ?? 'Unknown'}
              {results?.bestPath === path?.pathName && <Star className="w-3.5 h-3.5 text-yellow-400" />}
            </button>
          ))}
        </div>
      )}

      {currentPath && (
        <>
          {/* Summary */}
          <div className="bg-[#1e293b] rounded-2xl p-5 shadow-lg">
            <p className="text-slate-300 text-sm leading-relaxed">{currentPath?.summary ?? ''}</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <MetricCard
              icon={<TrendingUp className="w-5 h-5" />}
              label="Median Wealth"
              value={<AnimatedNumber value={currentPath?.wealthPercentiles?.p50 ?? 0} prefix="$" />}
              color="blue"
            />
            <MetricCard
              icon={<Brain className="w-5 h-5" />}
              label="Final Stress"
              value={<AnimatedNumber value={currentPath?.finalStress ?? 0} suffix="%" />}
              color={getStressColor(currentPath?.finalStress ?? 0)}
            />
            <MetricCard
              icon={<Flame className="w-5 h-5" />}
              label="Burnout Risk"
              value={<AnimatedNumber value={currentPath?.finalBurnoutRisk ?? 0} suffix="%" />}
              color={getRiskColor(currentPath?.finalBurnoutRisk ?? 0)}
            />
            <MetricCard
              icon={<Heart className="w-5 h-5" />}
              label="Lifestyle"
              value={<AnimatedNumber value={currentPath?.finalLifestyle ?? 0} suffix="/100" />}
              color="purple"
            />
            <MetricCard
              icon={<Clock className="w-5 h-5" />}
              label="Free Time"
              value={<AnimatedNumber value={Math.round((currentPath?.finalFreeTime ?? 0) * 10) / 10} suffix="h" />}
              color="cyan"
            />
            <MetricCard
              icon={<Shield className="w-5 h-5" />}
              label="Ruin Risk"
              value={<AnimatedNumber value={currentPath?.riskOfRuin ?? 0} suffix="%" />}
              color={getRiskColor(currentPath?.riskOfRuin ?? 0)}
            />
          </div>

          {/* Wealth Percentiles */}
          <div className="bg-[#1e293b] rounded-2xl p-6 shadow-lg">
            <h4 className="text-md font-semibold mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-400" />
              Wealth Probability Distribution
            </h4>
            <div className="h-72">
              <PercentileChart percentiles={currentPath?.wealthPercentiles} />
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#1e293b] rounded-2xl p-6 shadow-lg">
              <h4 className="text-md font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                Wealth Over Time
              </h4>
              <div className="h-64">
                <WealthChart snapshots={currentPath?.snapshots ?? []} />
              </div>
            </div>
            <div className="bg-[#1e293b] rounded-2xl p-6 shadow-lg">
              <h4 className="text-md font-semibold mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5 text-red-400" />
                Stress &amp; Burnout Over Time
              </h4>
              <div className="h-64">
                <StressChart snapshots={currentPath?.snapshots ?? []} />
              </div>
            </div>
          </div>

          {/* Lifestyle Chart */}
          <div className="bg-[#1e293b] rounded-2xl p-6 shadow-lg">
            <h4 className="text-md font-semibold mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-400" />
              Lifestyle &amp; Free Time Over Time
            </h4>
            <div className="h-64">
              <LifestyleChart snapshots={currentPath?.snapshots ?? []} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function BriefcaseIcon() {
  return <svg xmlns="https://image.shutterstock.com/image-vector/briefcase-thin-line-vector-icon-250nw-1920649895.jpg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>;
}

function LightbulbIcon() {
  return <svg xmlns="https://i.pinimg.com/564x/3d/06/fb/3d06fb81c856f75e37139f048b3edd73.jpg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>;
}

function MetricCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: React.ReactNode; color: string }) {
  const colorMap: Record<string, string> = {
    blue: 'from-blue-500/20 to-blue-600/10 text-blue-400',
    emerald: 'from-emerald-500/20 to-emerald-600/10 text-emerald-400',
    amber: 'from-amber-500/20 to-amber-600/10 text-amber-400',
    red: 'from-red-500/20 to-red-600/10 text-red-400',
    purple: 'from-purple-500/20 to-purple-600/10 text-purple-400',
    cyan: 'from-cyan-500/20 to-cyan-600/10 text-cyan-400',
    green: 'from-green-500/20 to-green-600/10 text-green-400',
  };
  const classes = colorMap?.[color] ?? colorMap.blue;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-gradient-to-br ${classes} rounded-xl p-4 shadow-lg`}
    >
      <div className="mb-2">{icon}</div>
      <p className="text-xs text-slate-400">{label}</p>
      <p className="text-lg font-bold text-white mt-0.5">{value}</p>
    </motion.div>
  );
}

function getStressColor(val: number): string {
  if (val > 70) return 'red';
  if (val > 40) return 'amber';
  return 'green';
}

function getRiskColor(val: number): string {
  if (val > 60) return 'red';
  if (val > 30) return 'amber';
  return 'green';
}
