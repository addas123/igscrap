import { Download, Search, ShieldCheck, User, ExternalLink, Filter } from 'lucide-react';
import { IGUser, ExportType, ScrapeStatus } from '../types';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface DataTableProps {
  results: IGUser[];
  status: ScrapeStatus;
  targetUsername?: string;
  onExport: (type: ExportType) => void;
}

export default function DataTable({ results, status, onExport, targetUsername }: DataTableProps) {
  return (
    <div className="bg-[#111111] rounded-2xl border border-white/5 flex flex-col h-full min-h-[600px]">
      <div className="p-6 border-b border-white/5 flex flex-wrap gap-4 items-center justify-between sticky top-0 bg-[#111111] rounded-t-2xl z-10">
        <div className="space-y-1">
          <h2 className="text-lg font-bold flex items-center gap-2">
            Result Pipeline
            {targetUsername && (
              <span className="text-xs font-mono font-normal text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/10">
                @{targetUsername}
              </span>
            )}
          </h2>
          <p className="text-xs text-gray-500 italic">Historical data stream from Instagram infrastructure.</p>
        </div>

        <div className="flex items-center gap-2">
          {status === ScrapeStatus.COMPLETED && (
            <>
              <button 
                onClick={() => onExport(ExportType.CSV)}
                className="flex items-center gap-2 px-3 py-2 bg-white text-black rounded-lg text-xs font-bold hover:bg-gray-200 transition-colors"
              >
                <Download size={14} />
                CSV
              </button>
              <button 
                onClick={() => onExport(ExportType.JSON)}
                className="flex items-center gap-2 px-3 py-2 bg-[#222222] text-white rounded-lg text-xs font-bold border border-white/10 hover:bg-[#333333] transition-colors"
              >
                <Download size={14} />
                JSON
              </button>
            </>
          )}
          <button className="p-2 border border-white/10 rounded-lg text-gray-400 hover:bg-white/5">
            <Filter size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead className="bg-black/20 sticky top-0 z-10">
            <tr className="border-b border-white/5">
              <th className="p-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-[#111111]">ID</th>
              <th className="p-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-[#111111]">Profile</th>
              <th className="p-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-[#111111]">Status</th>
              <th className="p-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-[#111111]">Reach</th>
              <th className="p-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-[#111111]">Info</th>
              <th className="p-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-[#111111]">Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {results.length === 0 && status !== ScrapeStatus.SCRAPING && (
                <tr>
                  <td colSpan={6} className="h-64 text-center">
                    <div className="flex flex-col items-center justify-center gap-3 text-gray-600">
                      <Search size={48} className="opacity-20" />
                      <p className="text-sm font-medium">No active data stream. Start a process to view results.</p>
                    </div>
                  </td>
                </tr>
              )}
              {results.map((user, idx) => (
                <motion.tr 
                  key={user.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group"
                >
                  <td className="p-4 font-mono text-[10px] text-gray-500 uppercase">
                    {user.id}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full border border-white/10 overflow-hidden shrink-0">
                        <img src={user.profilePicUrl} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold flex items-center gap-1">
                          {user.username}
                          {user.isVerified && <ShieldCheck size={12} className="text-blue-400 fill-blue-400/20" />}
                        </span>
                        <span className="text-[10px] text-gray-500">{user.fullName || 'No Name'}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {user.isPrivate ? (
                        <span className="px-2 py-0.5 rounded-full bg-yellow-400/10 text-yellow-400 text-[10px] font-bold">PRIVATE</span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-green-400/10 text-green-400 text-[10px] font-bold">PUBLIC</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col text-[10px] font-mono">
                      <span className="text-gray-300">{user.followerCount.toLocaleString()} followers</span>
                      <span className="text-gray-500">{user.followingCount.toLocaleString()} following</span>
                    </div>
                  </td>
                  <td className="p-4 max-w-[200px]">
                    <p className="text-[10px] text-gray-400 line-clamp-2 italic">
                      {user.biography || 'No biography detected.'}
                    </p>
                  </td>
                  <td className="p-4">
                    <button className="p-2 text-gray-500 hover:text-white transition-colors">
                      <ExternalLink size={14} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
            {status === ScrapeStatus.SCRAPING && (
              <tr>
                <td colSpan={6} className="p-4">
                  <div className="flex items-center justify-center gap-2 text-xs text-purple-400 font-medium py-8 italic">
                    <Loader2 size={14} className="animate-spin" />
                    Ingesting data stream from Instagram...
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-white/5 flex items-center justify-between text-[10px] font-bold text-gray-600 uppercase tracking-widest">
        <span>Session: {targetUsername ? `LIVE_DUMP_${targetUsername.toUpperCase()}` : 'IDLE'}</span>
        <span>Total Records: {results.length}</span>
      </div>
    </div>
  );
}

function Loader2({ size, className }: { size: number, className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={cn("lucide lucide-loader-2", className)}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}
