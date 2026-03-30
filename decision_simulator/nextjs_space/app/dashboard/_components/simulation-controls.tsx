'use client';
import { Play, Clock } from 'lucide-react';

interface Props {
  years: number;
  onYearsChange: (y: number) => void;
  onRun: () => void;
  loading: boolean;
  canRun: boolean;
}

export default function SimulationControls({ years, onYearsChange, onRun, loading, canRun }: Props) {
  return (
    <div className="bg-[#1e293b] rounded-2xl p-6 shadow-lg shadow-black/10">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-purple-400" />
            <span className="text-sm text-slate-300">Projection Period:</span>
          </div>
          <div className="flex items-center gap-2">
            {[10, 15, 20].map((y) => (
              <button
                key={y}
                onClick={() => onYearsChange(y)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  years === y
                    ? 'bg-purple-600/30 text-purple-300 shadow-md'
                    : 'bg-slate-700/50 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {y} Years
              </button>
            ))}
          </div>
        </div>
        <button
          onClick={onRun}
          disabled={loading || !canRun}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Play className="w-5 h-5" />
          )}
          {loading ? 'Simulating...' : 'Run Simulation'}
        </button>
      </div>
    </div>
  );
}
