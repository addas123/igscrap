import React from 'react';
import { Settings, Check, Clock, Download } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface ExportSettingsProps {
  options: {
    companyName: string;
    accentColor: string;
    includeBio: boolean;
    includeFollowCount: boolean;
  };
  setOptions: React.Dispatch<React.SetStateAction<{
    companyName: string;
    accentColor: string;
    includeBio: boolean;
    includeFollowCount: boolean;
  }>>;
}

export default function ExportSettings({ options, setOptions }: ExportSettingsProps) {
  const toggleBio = () => setOptions(prev => ({ ...prev, includeBio: !prev.includeBio }));
  const toggleFollow = () => setOptions(prev => ({ ...prev, includeFollowCount: !prev.includeFollowCount }));

  return (
    <div className="bg-[#111111] rounded-2xl border border-white/5 p-6 space-y-6">
      <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
        <Settings size={14} className="text-purple-500" />
        Branding Options
      </h2>

      <div className="space-y-4">
        <label className="flex items-center justify-between cursor-pointer group">
          <div className="flex flex-col">
            <span className="text-sm font-semibold group-hover:text-white transition-colors">Include Bio</span>
            <span className="text-[10px] text-gray-500 italic">Add user biography to export list</span>
          </div>
          <button 
            onClick={toggleBio}
            className={cn(
              "w-10 h-5 rounded-full transition-colors relative",
              options.includeBio ? "bg-purple-600" : "bg-white/10"
            )}
          >
            <div className={cn(
              "absolute top-1 w-3 h-3 rounded-full bg-white transition-all",
              options.includeBio ? "left-6" : "left-1"
            )} />
          </button>
        </label>

        <label className="flex items-center justify-between cursor-pointer group">
          <div className="flex flex-col">
            <span className="text-sm font-semibold group-hover:text-white transition-colors">Follow Metrics</span>
            <span className="text-[10px] text-gray-500 italic">Include follower counts in report</span>
          </div>
          <button 
            onClick={toggleFollow}
            className={cn(
              "w-10 h-5 rounded-full transition-colors relative",
              options.includeFollowCount ? "bg-purple-600" : "bg-white/10"
            )}
          >
            <div className={cn(
              "absolute top-1 w-3 h-3 rounded-full bg-white transition-all",
              options.includeFollowCount ? "left-6" : "left-1"
            )} />
          </button>
        </label>
      </div>

      <div className="pt-6 border-t border-white/5">
        <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 space-y-3">
          <div className="flex items-center gap-2 text-[10px] font-bold text-purple-400 uppercase tracking-wider">
            <Clock size={12} />
            Scheduled Tasks
          </div>
          <p className="text-[10px] text-gray-500 leading-relaxed italic">
            Automate your exports by setting up recurring extraction tasks (Available in Pro).
          </p>
          <button className="w-full py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-colors border border-purple-500/20">
            UPGRADE TO PRO
          </button>
        </div>
      </div>
    </div>
  );
}
