'use client';
import { useState } from 'react';
import { JobOption } from '@/lib/types';
import { Briefcase, Plus, X, ChevronDown, ChevronUp, Wifi } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  options: JobOption[];
  onChange: (o: JobOption[]) => void;
}

const defaultJob: () => JobOption = () => ({
  id: Date.now().toString() + Math.random().toString(36).slice(2),
  title: '',
  salary: 60000,
  stressLevel: 5,
  growthPotential: 5,
  commute: 30,
  remote: false,
});

export default function JobOptionsForm({ options, onChange }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const addJob = () => {
    const newJob = defaultJob();
    onChange([...(options ?? []), newJob]);
    setExpanded(newJob.id);
  };

  const removeJob = (id: string) => {
    onChange((options ?? []).filter((j) => j?.id !== id));
    if (expanded === id) setExpanded(null);
  };

  const updateJob = (id: string, updates: Partial<JobOption>) => {
    onChange(
      (options ?? []).map((j) => (j?.id === id ? { ...(j ?? {}), ...updates } : j)) as JobOption[]
    );
  };

  return (
    <div className="bg-[#1e293b] rounded-2xl p-6 shadow-lg shadow-black/10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-emerald-400" />
          Job Options
        </h3>
        <button
          onClick={addJob}
          className="px-3 py-1.5 bg-emerald-600/20 text-emerald-400 rounded-lg text-sm font-medium hover:bg-emerald-600/30 transition flex items-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" /> Add Job
        </button>
      </div>

      {(options?.length ?? 0) === 0 ? (
        <p className="text-slate-500 text-sm py-4 text-center">No job options added yet. Click &quot;Add Job&quot; to start.</p>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {(options ?? []).map((job) => (
              <motion.div
                key={job?.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-[#0f172a] rounded-xl overflow-hidden"
              >
                <div
                  className="flex items-center justify-between p-3 cursor-pointer hover:bg-slate-800/50 transition"
                  onClick={() => setExpanded(expanded === job?.id ? null : (job?.id ?? null))}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-600/20 flex items-center justify-center">
                      <Briefcase className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{job?.title || 'Untitled Job'}</p>
                      <p className="text-xs text-slate-400">${(job?.salary ?? 0).toLocaleString()}/yr</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); removeJob(job?.id ?? ''); }}
                      className="w-7 h-7 rounded-lg hover:bg-red-500/20 flex items-center justify-center transition"
                    >
                      <X className="w-3.5 h-3.5 text-red-400" />
                    </button>
                    {expanded === job?.id ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </div>
                </div>
                {expanded === job?.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="px-3 pb-3 space-y-3"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-slate-400 mb-1 block">Job Title</label>
                        <input
                          type="text"
                          value={job?.title ?? ''}
                          onChange={(e) => updateJob(job?.id ?? '', { title: e.target.value })}
                          placeholder="e.g. Senior Engineer"
                          className="w-full px-3 py-2 bg-[#1e293b] border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-400 mb-1 block">Salary ($)</label>
                        <input
                          type="number"
                          value={job?.salary ?? 60000}
                          onChange={(e) => updateJob(job?.id ?? '', { salary: parseFloat(e.target.value) || 0 })}
                          className="w-full px-3 py-2 bg-[#1e293b] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 transition"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-slate-400 mb-1 block">Stress Level (1-10): {job?.stressLevel ?? 5}</label>
                        <input
                          type="range"
                          min={1} max={10}
                          value={job?.stressLevel ?? 5}
                          onChange={(e) => updateJob(job?.id ?? '', { stressLevel: parseInt(e.target.value) })}
                          className="w-full accent-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-400 mb-1 block">Growth (1-10): {job?.growthPotential ?? 5}</label>
                        <input
                          type="range"
                          min={1} max={10}
                          value={job?.growthPotential ?? 5}
                          onChange={(e) => updateJob(job?.id ?? '', { growthPotential: parseInt(e.target.value) })}
                          className="w-full accent-emerald-500"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <label className="text-xs text-slate-400 mb-1 block">Commute (min)</label>
                        <input
                          type="number"
                          value={job?.commute ?? 30}
                          onChange={(e) => updateJob(job?.id ?? '', { commute: parseInt(e.target.value) || 0 })}
                          className="w-full px-3 py-2 bg-[#1e293b] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 transition"
                        />
                      </div>
                      <div className="flex items-center gap-2 mt-4">
                        <button
                          onClick={() => updateJob(job?.id ?? '', { remote: !(job?.remote ?? false) })}
                          className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition ${
                            job?.remote
                              ? 'bg-emerald-600/20 text-emerald-400'
                              : 'bg-slate-700/50 text-slate-400'
                          }`}
                        >
                          <Wifi className="w-3.5 h-3.5" />
                          Remote
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
