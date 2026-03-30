'use client';
import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, LogOut, LayoutDashboard, History,
  Activity
} from 'lucide-react';
import ProfileForm from './profile-form';
import JobOptionsForm from './job-options-form';
import BusinessIdeasForm from './business-ideas-form';
import SimulationControls from './simulation-controls';
import SimulationResults from './simulation-results';
import SimulationHistory from './simulation-history';
import { UserProfile, JobOption, BusinessIdea, SimulationResultData } from '@/lib/types';

export default function DashboardClient() {
  const { data: session } = useSession() || {};
  const [activeTab, setActiveTab] = useState<'simulate' | 'history'>('simulate');
  const [profile, setProfile] = useState<UserProfile>({
    age: 25, income: 50000, city: '', debt: 0, goals: '',
  });
  const [jobOptions, setJobOptions] = useState<JobOption[]>([]);
  const [businessIdeas, setBusinessIdeas] = useState<BusinessIdea[]>([]);
  const [years, setYears] = useState(10);
  const [results, setResults] = useState<SimulationResultData | null>(null);
  const [loading, setLoading] = useState(false);
  const [profileLoaded, setProfileLoaded] = useState(false);

  useEffect(() => {
    fetch('/api/profile')
      .then((r) => r.json())
      .then((data) => {
        if (data?.age) {
          setProfile({
            age: data.age ?? 25,
            income: data.income ?? 50000,
            city: data.city ?? '',
            debt: data.debt ?? 0,
            goals: data.goals ?? '',
          });
        }
        setProfileLoaded(true);
      })
      .catch(() => setProfileLoaded(true));
  }, []);

  const runSimulation = async () => {
    if ((jobOptions?.length ?? 0) === 0 && (businessIdeas?.length ?? 0) === 0) return;
    setLoading(true);
    try {
      await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });
      const res = await fetch('/api/simulations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile,
          jobOptions,
          businessIdeas,
          yearsToProject: years,
          title: `Simulation - ${new Date().toLocaleDateString()}`,
        }),
      });
      const data = await res.json();
      if (data?.results) setResults(data.results);
    } catch (err) {
      console.error('Simulation failed:', err);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0f172a]/90 backdrop-blur-lg border-b border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Decision Simulator
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('simulate')}
              className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${
                activeTab === 'simulate'
                  ? 'bg-blue-600/20 text-blue-400'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Simulate
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${
                activeTab === 'history'
                  ? 'bg-blue-600/20 text-blue-400'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <History className="w-4 h-4" />
              History
            </button>
            <div className="w-px h-6 bg-slate-700 mx-2" />
            <span className="text-sm text-slate-400 hidden sm:block">
              {session?.user?.email ?? ''}
            </span>
            <button
              onClick={() => signOut({ callbackUrl: '/login' })}
              className="px-3 py-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all flex items-center gap-1 text-sm"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'simulate' ? (
            <motion.div
              key="simulate"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hero */}
              <div className="mb-8">
                <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
                  <Activity className="w-6 h-6 text-blue-400" />
                  Life Decision <span className="text-blue-400">Simulator</span>
                </h1>
                <p className="text-slate-400">
                  Enter your profile, add job options or business ideas, then run the simulation to see projected outcomes.
                </p>
              </div>

              {/* Input Forms */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {profileLoaded && (
                  <ProfileForm profile={profile} onChange={setProfile} />
                )}
                <div className="space-y-6">
                  <JobOptionsForm options={jobOptions} onChange={setJobOptions} />
                  <BusinessIdeasForm ideas={businessIdeas} onChange={setBusinessIdeas} />
                </div>
              </div>

              {/* Simulation Controls */}
              <SimulationControls
                years={years}
                onYearsChange={setYears}
                onRun={runSimulation}
                loading={loading}
                canRun={(jobOptions?.length ?? 0) > 0 || (businessIdeas?.length ?? 0) > 0}
              />

              {/* Results */}
              {results && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-8"
                >
                  <SimulationResults results={results} />
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <SimulationHistory
                onLoadSimulation={(sim: Record<string, unknown>) => {
                  setProfile((sim?.profileData as UserProfile) ?? profile);
                  setJobOptions((sim?.jobOptions as JobOption[]) ?? []);
                  setBusinessIdeas((sim?.businessIdeas as BusinessIdea[]) ?? []);
                  setResults((sim?.results as SimulationResultData) ?? null);
                  setActiveTab('simulate');
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
