/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { 
  Instagram, 
  Search, 
  Download, 
  Settings, 
  History, 
  LayoutDashboard, 
  Menu, 
  X, 
  Github,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Filter,
  Palette
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { IGUser, ExportType, ScrapeStatus } from './types';

// Components
import SidebarItem from './components/SidebarItem';
import ScraperPanel from './components/ScraperPanel';
import DataTable from './components/DataTable';
import ExportSettings from './components/ExportSettings';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'history' | 'branding' | 'settings'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [scrapeStatus, setScrapeStatus] = useState<ScrapeStatus>(ScrapeStatus.IDLE);
  const [results, setResults] = useState<IGUser[]>([]);
  const [progress, setProgress] = useState(0);
  const [targetUsername, setTargetUsername] = useState('');
  
  // Branding State
  const [brandingOptions, setBrandingOptions] = useState({
    companyName: 'IGSCRAP PRO',
    accentColor: '#833ab4', // Classic IG Purple
    includeBio: true,
    includeFollowCount: true,
  });

  const handleStartScrape = async (username: string) => {
    if (!username) return;
    
    setTargetUsername(username);
    setScrapeStatus(ScrapeStatus.SCRAPING);
    setResults([]);
    setProgress(0);

    // Simulate scraping process
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(r => setTimeout(r, 400));
      setProgress(i);
      
      // Add fake results as we go
      if (i > 0 && i % 20 === 0) {
        const newBatch: IGUser[] = Array.from({ length: 5 }).map((_, idx) => ({
          id: Math.random().toString(36).substr(2, 9),
          username: `user_${Math.random().toString(36).substr(2, 5)}`,
          fullName: `Full Name ${results.length + idx + 1}`,
          profilePicUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.random()}`,
          isPrivate: Math.random() > 0.8,
          isVerified: Math.random() > 0.9,
          biography: 'Explorer of worlds and data.',
          followerCount: Math.floor(Math.random() * 5000),
          followingCount: Math.floor(Math.random() * 500),
        }));
        setResults(prev => [...prev, ...newBatch]);
      }
    }
    
    setScrapeStatus(ScrapeStatus.COMPLETED);
  };

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-gray-100 font-sans overflow-hidden">
      {/* Mobile Backdrop */}
      {!isSidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/60 z-20"
          onClick={() => setIsSidebarOpen(true)}
        />
      )}

      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className={cn(
          "bg-[#111111] border-r border-white/5 flex flex-col h-full z-30",
          !isSidebarOpen && "items-center"
        )}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-600 to-orange-500 flex items-center justify-center shrink-0 shadow-lg shadow-purple-500/20">
            <Cpu className="text-white w-6 h-6" />
          </div>
          {isSidebarOpen && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-bold text-xl tracking-tighter"
            >
              IGSCRAP
            </motion.span>
          )}
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Export Studio" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')}
            collapsed={!isSidebarOpen}
          />
          <SidebarItem 
            icon={History} 
            label="Export History" 
            active={activeTab === 'history'} 
            onClick={() => setActiveTab('history')}
            collapsed={!isSidebarOpen}
          />
          <SidebarItem 
            icon={Palette} 
            label="Custom Branding" 
            active={activeTab === 'branding'} 
            onClick={() => setActiveTab('branding')}
            collapsed={!isSidebarOpen}
          />
          <SidebarItem 
            icon={Settings} 
            label="Settings" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')}
            collapsed={!isSidebarOpen}
          />
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-white/5 text-gray-500 hover:text-white transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#0d0d0d]/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-sm font-medium text-gray-400">
              {activeTab === 'dashboard' && 'STUDIO / EXPORT TOOL'}
              {activeTab === 'history' && 'WORKSPACE / HISTORY'}
              {activeTab === 'branding' && 'BRANDING / CUSTOMIZATION'}
              {activeTab === 'settings' && 'SYSTEM / SETTINGS'}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-[10px] font-bold text-green-400 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Engine Online
            </div>
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <Github size={16} className="text-gray-400" />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-6xl mx-auto space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1 space-y-6">
                    <ScraperPanel 
                      onStart={handleStartScrape} 
                      status={scrapeStatus} 
                      progress={progress}
                    />
                    <ExportSettings 
                      options={brandingOptions} 
                      setOptions={setBrandingOptions} 
                    />
                  </div>
                  
                  <div className="lg:col-span-2 space-y-6">
                    <DataTable 
                      results={results} 
                      status={scrapeStatus} 
                      onExport={(type) => console.log(`Exporting ${type}`)}
                      targetUsername={targetUsername}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'branding' && (
              <motion.div 
                key="branding"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-3xl mx-auto"
              >
                <div className="bg-[#111111] rounded-2xl border border-white/5 p-8">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <Palette className="text-purple-500" />
                    White Label Branding
                  </h2>
                  <p className="text-gray-400 mb-8">
                    Customize how your exported data files and reports appear to your clients or team members.
                  </p>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Report Header Name</label>
                      <input 
                        type="text" 
                        value={brandingOptions.companyName}
                        onChange={(e) => setBrandingOptions(prev => ({ ...prev, companyName: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500/50 transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Theme Color</label>
                      <div className="flex gap-4">
                        {['#833ab4', '#22c55e', '#ef4444', '#3b82f6'].map(color => (
                          <button 
                            key={color}
                            onClick={() => setBrandingOptions(prev => ({ ...prev, accentColor: color }))}
                            className={cn(
                              "w-10 h-10 rounded-full border-2 transition-transform active:scale-95",
                              brandingOptions.accentColor === color ? "border-white" : "border-transparent"
                            )}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-12 p-6 rounded-xl border border-white/5 bg-black/40">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">Preview (CSV Header)</h3>
                    <div className="font-mono text-xs text-gray-400 bg-black p-4 rounded border border-white/5 overflow-x-auto whitespace-nowrap">
                      # GESTAL_REPORT: {brandingOptions.companyName} | TYPE: FOLLOWERS | DATE: 2024-04-29 <br/>
                      # Generated with IGSCRAP ENGINE v2.0 <br/>
                      -------------------------------------------------------------------------------- <br/>
                      ID, Username, Full Name, Verified, Private, Follower Count, Bio
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'history' && (
              <motion.div 
                key="history"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-4xl mx-auto space-y-6"
              >
                <div className="bg-[#111111] rounded-2xl border border-white/5 p-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto text-gray-500">
                    <History size={32} />
                  </div>
                  <h2 className="text-xl font-bold">No Export History</h2>
                  <p className="text-gray-500 max-w-sm mx-auto">
                    Your previous extractions will appear here. Start a new task in the Export Studio to see results.
                  </p>
                  <button 
                    onClick={() => setActiveTab('dashboard')}
                    className="px-6 py-2 bg-white text-black rounded-lg text-sm font-bold hover:bg-gray-200"
                  >
                    Go to Studio
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-3xl mx-auto"
              >
                <div className="bg-[#111111] rounded-2xl border border-white/5 divide-y divide-white/5">
                  <div className="p-8">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                      <Settings className="text-gray-400" />
                      App Settings
                    </h2>
                    
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-bold">API Integration</div>
                          <div className="text-xs text-gray-500">Connect to external scraping APIs for larger datasets.</div>
                        </div>
                        <button className="text-xs font-bold text-purple-400 hover:underline">CONFIGURE</button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-bold">Safe Mode</div>
                          <div className="text-xs text-gray-500">Add random delays between requests to prevent flagging.</div>
                        </div>
                        <div className="w-10 h-5 bg-green-500 rounded-full relative">
                           <div className="absolute top-1 left-6 w-3 h-3 bg-white rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8 bg-black/20">
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-600 uppercase tracking-widest mb-4">
                      <ShieldCheck size={14} />
                      Security & Privacy
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed italic">
                      IGSCRAP does not store your Instagram credentials. All sessions are processed locally within your secure workspace environment.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>
    </div>
  );
}

