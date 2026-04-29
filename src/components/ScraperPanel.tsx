import React, { useState } from 'react';
import { Search, Loader2, Play, CheckCircle2, AlertCircle, Instagram } from 'lucide-react';
import { ScrapeStatus } from '../types';
import { cn } from '@/src/lib/utils';

interface ScraperPanelProps {
  onStart: (username: string) => void;
  status: ScrapeStatus;
  progress: number;
}

export default function ScraperPanel({ onStart, status, progress }: ScraperPanelProps) {
  const [username, setUsername] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onStart(username.trim());
    }
  };

  return (
    <div className="bg-[#111111] rounded-2xl border border-white/5 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
          <Search size={14} className="text-purple-500" />
          Extraction Config
        </h2>
        {status === ScrapeStatus.SCRAPING && (
          <div className="flex items-center gap-2 text-[10px] text-purple-400 font-bold bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
            <Loader2 size={10} className="animate-spin" />
            LIVE
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-gray-600 uppercase mb-2 ml-1">Target Account</label>
          <div className="relative">
            <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text"
              placeholder="e.g. nike"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={status === ScrapeStatus.SCRAPING}
              className="w-full bg-black border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-purple-500/50 transition-colors disabled:opacity-50"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button 
            type="button" 
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-semibold text-gray-400 hover:bg-white/10 transition-colors"
          >
            Followers
          </button>
          <button 
            type="button" 
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-semibold text-gray-400 hover:bg-white/10 transition-colors"
          >
            Following
          </button>
        </div>

        <button 
          type="submit"
          disabled={status === ScrapeStatus.SCRAPING || !username}
          className={cn(
            "w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-sm tracking-tight transition-all active:scale-[0.98]",
            status === ScrapeStatus.SCRAPING 
              ? "bg-purple-600/50 cursor-wait" 
              : "bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 shadow-lg shadow-purple-500/20"
          )}
        >
          {status === ScrapeStatus.SCRAPING ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              SCRAPING... {progress}%
            </>
          ) : (
            <>
              <Play size={18} fill="currentColor" />
              START EXTRACTION
            </>
          )}
        </button>
      </form>

      {status !== ScrapeStatus.IDLE && (
        <div className="pt-4 border-t border-white/5 space-y-4">
          <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase italic">
            <span>Global Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-500" 
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <div className="grid grid-cols-3 gap-2">
            <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-center">
              <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
                {Math.floor(progress * 1.5)}
              </div>
              <div className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Identified</div>
            </div>
            <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-center">
              <div className="text-xl font-bold text-green-400">
                {Math.floor(progress * 0.2)}
              </div>
              <div className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Verified</div>
            </div>
            <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-center">
              <div className="text-xl font-bold text-yellow-400">
                {Math.floor(progress * 0.1)}
              </div>
              <div className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Private</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
