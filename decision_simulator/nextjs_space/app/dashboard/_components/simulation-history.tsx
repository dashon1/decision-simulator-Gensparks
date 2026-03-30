'use client';
import { useState, useEffect } from 'react';
import { History, Trash2, Eye, Clock, TrendingUp, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SimRecord {
  [key: string]: unknown;
  id: string;
  title: string;
  createdAt: string;
  yearsProjected: number;
  profileData: Record<string, unknown>;
  jobOptions: unknown[];
  businessIdeas: unknown[];
  results: Record<string, unknown>;
}

interface Props {
  onLoadSimulation: (sim: Record<string, unknown>) => void;
}

export default function SimulationHistory({ onLoadSimulation }: Props) {
  const [simulations, setSimulations] = useState<SimRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/simulations');
      const data = await res.json();
      setSimulations(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch history:', err);
    }
    setLoading(false);
  };

  useEffect(() => { fetchHistory(); }, []);

  const deleteSim = async (id: string) => {
    try {
      await fetch(`/api/simulations/${id}`, { method: 'DELETE' });
      setSimulations((prev) => (prev ?? []).filter((s) => s?.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <History className="w-6 h-6 text-blue-400" />
          Simulation <span className="text-blue-400">History</span>
        </h2>
        <p className="text-slate-400 mt-1">Review and compare past simulation results</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-slate-600 border-t-blue-400 rounded-full animate-spin" />
        </div>
      ) : (simulations?.length ?? 0) === 0 ? (
        <div className="bg-[#1e293b] rounded-2xl p-12 text-center">
          <AlertCircle className="w-12 h-12 text-slate-500 mx-auto mb-4" />
          <p className="text-slate-400 text-lg">No simulations yet</p>
          <p className="text-slate-500 text-sm mt-1">Run your first simulation to see it here</p>
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {(simulations ?? []).map((sim, idx) => {
              const results = sim?.results as { bestPath?: string; paths?: { pathName?: string; type?: string }[] } | undefined;
              const pathCount = (results?.paths?.length ?? 0);
              return (
                <motion.div
                  key={sim?.id ?? idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-[#1e293b] rounded-xl p-4 shadow-lg hover:bg-[#253348] transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-white truncate">{sim?.title ?? 'Untitled'}</p>
                      <div className="flex items-center gap-4 mt-1.5">
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {sim?.createdAt ? new Date(sim.createdAt).toLocaleDateString() : 'Unknown'}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          {sim?.yearsProjected ?? 10}yr projection
                        </span>
                        <span className="text-xs text-slate-400">
                          {pathCount} path{pathCount !== 1 ? 's' : ''}
                        </span>
                      </div>
                      {results?.bestPath && (
                        <div className="mt-2">
                          <span className="text-xs bg-blue-600/20 text-blue-300 px-2 py-0.5 rounded-md">
                            Best: {results.bestPath}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={() => onLoadSimulation(sim)}
                        className="px-3 py-2 bg-blue-600/20 text-blue-400 rounded-lg text-sm hover:bg-blue-600/30 transition flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> View
                      </button>
                      <button
                        onClick={() => deleteSim(sim?.id ?? '')}
                        className="px-3 py-2 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-lg text-sm transition flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
