'use client';
import { UserProfile } from '@/lib/types';
import { User, DollarSign, MapPin, CreditCard, Target } from 'lucide-react';

interface Props {
  profile: UserProfile;
  onChange: (p: UserProfile) => void;
}

export default function ProfileForm({ profile, onChange }: Props) {
  const update = (key: keyof UserProfile, val: string | number) => {
    onChange({ ...(profile ?? {}), [key]: val } as UserProfile);
  };

  return (
    <div className="bg-[#1e293b] rounded-2xl p-6 shadow-lg shadow-black/10">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <User className="w-5 h-5 text-blue-400" />
        Personal Profile
      </h3>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Age</label>
            <input
              type="number"
              value={profile?.age ?? 25}
              onChange={(e) => update('age', parseInt(e.target.value) || 25)}
              className="w-full px-4 py-2.5 bg-[#0f172a] border border-slate-700 rounded-xl text-white focus:outline-none focus:border-blue-500 transition"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Annual Income ($)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="number"
                value={profile?.income ?? 50000}
                onChange={(e) => update('income', parseFloat(e.target.value) || 0)}
                className="w-full pl-9 pr-4 py-2.5 bg-[#0f172a] border border-slate-700 rounded-xl text-white focus:outline-none focus:border-blue-500 transition"
              />
            </div>
          </div>
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">City</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={profile?.city ?? ''}
              onChange={(e) => update('city', e.target.value)}
              placeholder="e.g. San Francisco"
              className="w-full pl-9 pr-4 py-2.5 bg-[#0f172a] border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
            />
          </div>
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Existing Debt ($)</label>
          <div className="relative">
            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="number"
              value={profile?.debt ?? 0}
              onChange={(e) => update('debt', parseFloat(e.target.value) || 0)}
              className="w-full pl-9 pr-4 py-2.5 bg-[#0f172a] border border-slate-700 rounded-xl text-white focus:outline-none focus:border-blue-500 transition"
            />
          </div>
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Life Goals</label>
          <div className="relative">
            <Target className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <textarea
              value={profile?.goals ?? ''}
              onChange={(e) => update('goals', e.target.value)}
              placeholder="e.g. Financial independence, early retirement, travel"
              rows={2}
              className="w-full pl-9 pr-4 py-2.5 bg-[#0f172a] border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
