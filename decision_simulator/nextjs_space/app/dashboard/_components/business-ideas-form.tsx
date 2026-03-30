'use client';
import { useState } from 'react';
import { BusinessIdea } from '@/lib/types';
import { Lightbulb, Plus, X, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  ideas: BusinessIdea[];
  onChange: (i: BusinessIdea[]) => void;
}

const defaultBiz: () => BusinessIdea = () => ({
  id: Date.now().toString() + Math.random().toString(36).slice(2),
  name: '',
  investmentNeeded: 10000,
  timeCommitment: 40,
  successProbability: 50,
  potentialRevenue: 100000,
});

export default function BusinessIdeasForm({ ideas, onChange }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const addIdea = () => {
    const newIdea = defaultBiz();
    onChange([...(ideas ?? []), newIdea]);
    setExpanded(newIdea.id);
  };

  const removeIdea = (id: string) => {
    onChange((ideas ?? []).filter((b) => b?.id !== id));
    if (expanded === id) setExpanded(null);
  };

  const updateIdea = (id: string, updates: Partial<BusinessIdea>) => {
    onChange(
      (ideas ?? []).map((b) => (b?.id === id ? { ...(b ?? {}), ...updates } : b)) as BusinessIdea[]
    );
  };

  return (
    <div className="bg-[#1e293b] rounded-2xl p-6 shadow-lg shadow-black/10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-amber-400" />
          Business Ideas
        </h3>
        <button
          onClick={addIdea}
          className="px-3 py-1.5 bg-amber-600/20 text-amber-400 rounded-lg text-sm font-medium hover:bg-amber-600/30 transition flex items-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" /> Add Idea
        </button>
      </div>

      {(ideas?.length ?? 0) === 0 ? (
        <p className="text-slate-500 text-sm py-4 text-center">No business ideas yet. Click &quot;Add Idea&quot; to start.</p>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {(ideas ?? []).map((biz) => (
              <motion.div
                key={biz?.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-[#0f172a] rounded-xl overflow-hidden"
              >
                <div
                  className="flex items-center justify-between p-3 cursor-pointer hover:bg-slate-800/50 transition"
                  onClick={() => setExpanded(expanded === biz?.id ? null : (biz?.id ?? null))}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-600/20 flex items-center justify-center">
                      <Lightbulb className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{biz?.name || 'Untitled Idea'}</p>
                      <p className="text-xs text-slate-400">${(biz?.investmentNeeded ?? 0).toLocaleString()} investment</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); removeIdea(biz?.id ?? ''); }}
                      className="w-7 h-7 rounded-lg hover:bg-red-500/20 flex items-center justify-center transition"
                    >
                      <X className="w-3.5 h-3.5 text-red-400" />
                    </button>
                    {expanded === biz?.id ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </div>
                </div>
                {expanded === biz?.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="px-3 pb-3 space-y-3"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-slate-400 mb-1 block">Business Name</label>
                        <input
                          type="text"
                          value={biz?.name ?? ''}
                          onChange={(e) => updateIdea(biz?.id ?? '', { name: e.target.value })}
                          placeholder="e.g. SaaS Startup"
                          className="w-full px-3 py-2 bg-[#1e293b] border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-400 mb-1 block">Investment ($)</label>
                        <input
                          type="number"
                          value={biz?.investmentNeeded ?? 10000}
                          onChange={(e) => updateIdea(biz?.id ?? '', { investmentNeeded: parseFloat(e.target.value) || 0 })}
                          className="w-full px-3 py-2 bg-[#1e293b] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 transition"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-slate-400 mb-1 block">Time (hrs/wk): {biz?.timeCommitment ?? 40}</label>
                        <input
                          type="range"
                          min={10} max={80}
                          value={biz?.timeCommitment ?? 40}
                          onChange={(e) => updateIdea(biz?.id ?? '', { timeCommitment: parseInt(e.target.value) })}
                          className="w-full accent-amber-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-400 mb-1 block">Success Prob (%): {biz?.successProbability ?? 50}</label>
                        <input
                          type="range"
                          min={5} max={95}
                          value={biz?.successProbability ?? 50}
                          onChange={(e) => updateIdea(biz?.id ?? '', { successProbability: parseInt(e.target.value) })}
                          className="w-full accent-amber-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Potential Annual Revenue ($)</label>
                      <input
                        type="number"
                        value={biz?.potentialRevenue ?? 100000}
                        onChange={(e) => updateIdea(biz?.id ?? '', { potentialRevenue: parseFloat(e.target.value) || 0 })}
                        className="w-full px-3 py-2 bg-[#1e293b] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 transition"
                      />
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
