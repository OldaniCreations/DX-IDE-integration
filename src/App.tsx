import React, { useState, useEffect } from 'react';
import { 
  FileCode, 
  Folder, 
  Search, 
  Settings, 
  GitBranch, 
  Terminal as TerminalIcon, 
  X, 
  CheckCircle2, 
  ChevronRight,
  Code2,
  Layout,
  Command,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type LikertValue = 1 | 2 | 3 | 4 | 5 | null;

// --- Components ---

const ActivityBar = () => (
  <div className="w-12 bg-[#0B1120] border-r border-slate-800 flex flex-col items-center py-4 gap-4 flex-shrink-0">
    <div className="p-2 text-blue-400 bg-blue-500/10 rounded-lg cursor-pointer">
      <GitBranch size={20} />
    </div>
    <div className="p-2 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer">
      <Layout size={20} />
    </div>
    <div className="p-2 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer">
      <Search size={20} />
    </div>
    <div className="mt-auto p-2 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer">
      <Settings size={20} />
    </div>
  </div>
);

const Sidebar = () => (
  <div className="w-64 bg-[#0F172A] border-r border-slate-800 flex flex-col flex-shrink-0">
    <div className="h-9 px-4 flex items-center text-[10px] font-bold text-slate-500 uppercase tracking-widest border-bottom border-slate-800">
      Explorer
    </div>
    <div className="flex-1 py-2 overflow-y-auto">
      <div className="px-4 py-1 flex items-center gap-2 text-slate-400 hover:bg-slate-800/50 cursor-pointer text-sm">
        <Folder size={16} className="text-blue-400" />
        <span>src</span>
      </div>
      <div className="px-4 py-1 flex items-center gap-2 bg-blue-500/10 text-blue-400 border-r-2 border-blue-500 cursor-pointer text-sm">
        <div className="w-4" />
        <FileCode size={16} />
        <span className="font-mono">api-service.ts</span>
      </div>
      <div className="px-4 py-1 flex items-center gap-2 text-slate-400 hover:bg-slate-800/50 cursor-pointer text-sm">
        <div className="w-4" />
        <FileCode size={16} />
        <span className="font-mono">auth.ts</span>
      </div>
      <div className="px-4 py-1 flex items-center gap-2 text-slate-400 hover:bg-slate-800/50 cursor-pointer text-sm">
        <Folder size={16} className="text-slate-500" />
        <span>tests</span>
      </div>
      <div className="px-4 py-1 flex items-center gap-2 text-slate-400 hover:bg-slate-800/50 cursor-pointer text-sm">
        <FileCode size={16} className="text-slate-500" />
        <span className="font-mono">package.json</span>
      </div>
    </div>
  </div>
);

const Editor = () => {
  return (
    <div className="flex-1 flex flex-col bg-[#0D1117] overflow-hidden">
      <div className="h-9 bg-[#161B22] flex items-center px-2 border-b border-slate-900">
        <div className="flex gap-1.5 px-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
        </div>
        <div className="flex ml-4">
          <div className="px-4 py-2 text-xs font-mono text-slate-300 bg-[#0D1117] border-t border-x border-slate-800 rounded-t-md flex items-center gap-2">
            api-service.ts
            <X size={12} className="text-slate-500 hover:text-slate-300 cursor-pointer" />
          </div>
          <div className="px-4 py-2 text-xs font-mono text-slate-500 hover:text-slate-300 cursor-pointer flex items-center gap-2">
            copilot-config.yml
          </div>
        </div>
      </div>
      
      <div className="flex-1 flex overflow-hidden">
        <div className="w-12 bg-[#0D1117] border-r border-slate-800/50 py-4 text-right pr-3 text-slate-600 font-mono text-sm leading-relaxed select-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <div className="flex-1 p-4 font-mono text-sm leading-relaxed overflow-y-auto">
          <div className="flex gap-4">
            <span className="text-blue-400">import</span>
            <span className="text-slate-300">{`{ Injectable }`}</span>
            <span className="text-blue-400">from</span>
            <span className="text-emerald-400">'@nestjs/common'</span>
            <span className="text-slate-500">;</span>
          </div>
          <div className="flex gap-4">
            <span className="text-blue-400">import</span>
            <span className="text-slate-300">{`{ GithubService }`}</span>
            <span className="text-blue-400">from</span>
            <span className="text-emerald-400">'./github.service'</span>
            <span className="text-slate-500">;</span>
          </div>
          <div className="h-4" />
          <div className="text-amber-400">@Injectable()</div>
          <div className="flex gap-2">
            <span className="text-blue-400">export class</span>
            <span className="text-emerald-400">ApiService</span>
            <span className="text-slate-300">{`{`}</span>
          </div>
          <div className="flex gap-2 pl-4">
            <span className="text-slate-300">constructor(</span>
          </div>
          <div className="flex gap-2 pl-8">
            <span className="text-blue-400">private</span>
            <span className="text-purple-400">github</span>
            <span className="text-slate-300">:</span>
            <span className="text-emerald-400">GithubService</span>
            <span className="text-slate-500">,</span>
          </div>
          <div className="flex gap-2 pl-4">
            <span className="text-slate-300">) {}</span>
          </div>
          <div className="h-4" />
          <div className="bg-blue-500/10 -mx-4 px-4 flex gap-2 pl-8">
            <span className="text-blue-400">async</span>
            <span className="text-emerald-400">createRepo</span>
            <span className="text-slate-300">(</span>
            <span className="text-purple-400">name</span>
            <span className="text-slate-300">:</span>
            <span className="text-emerald-400">string</span>
            <span className="text-slate-300">) {'{'}</span>
          </div>
          <div className="bg-blue-500/10 -mx-4 px-4 flex gap-2 pl-12">
            <span className="text-slate-500 italic">// TODO: add validation</span>
            <span className="text-slate-600 bg-slate-800/50 px-1 rounded">validateName(name)</span>
          </div>
          <div className="flex gap-2 pl-12">
            <span className="text-blue-400">return await</span>
            <span className="text-slate-300">this.</span>
            <span className="text-purple-400">github</span>
          </div>
          <div className="flex gap-2 pl-16">
            <span className="text-slate-300">.createRepository({'{'}</span>
            <span className="text-purple-400">name</span>
            <span className="text-slate-500">,</span>
          </div>
          <div className="flex gap-2 pl-20">
            <span className="text-slate-300">private:</span>
            <span className="text-blue-400">false</span>
            <span className="text-slate-300">{' });'}</span>
          </div>
          <div className="flex gap-2 pl-8">
            <span className="text-slate-300">{'}'}</span>
          </div>
          <div className="flex gap-2 pl-4">
            <span className="text-slate-300">{'}'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isCommitted, setIsCommitted] = useState(false);
  const [terminalLines, setTerminalLines] = useState<string[]>([
    '$ git status',
    'On branch main — 1 file modified: src/api-service.ts'
  ]);
  const [likert1, setLikert1] = useState<LikertValue>(null);
  const [familiarity, setFamiliarity] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCommit = () => {
    if (isCommitted) return;
    
    setIsCommitted(true);
    setTerminalLines(prev => [
      ...prev,
      '$ git commit -m "feat: add createRepo endpoint"',
      '[main 3f2a1c9] feat: add createRepo endpoint',
      '1 file changed, 14 insertions(+), 2 deletions(-)',
      '↑ DX Signal: 4 rephrases detected this session — surfacing check-in...'
    ]);

    setTimeout(() => {
      setIsFeedbackOpen(true);
    }, 800);
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    setTimeout(() => {
      setIsFeedbackOpen(false);
      // Reset after closing animation
      setTimeout(() => {
        setIsSubmitted(false);
        setLikert1(null);
        setFamiliarity(null);
      }, 500);
    }, 2500);
  };

  return (
    <div className="h-screen flex flex-col bg-[#0F172A]">
      {/* Top Bar */}
      <div className="h-10 bg-[#0B1120] border-b border-slate-800 flex items-center px-4 gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center">
            <Code2 size={14} className="text-white" />
          </div>
          <span className="font-bold text-blue-400">DX Signal IDE</span>
        </div>
        <span className="text-slate-600">|</span>
        <div className="flex items-center gap-2 text-slate-400">
          <Activity size={14} className="text-emerald-500" />
          <span>Signal Active</span>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <span className="bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">Interactive Prototype</span>
          <span className="text-slate-500">v1.0.4</span>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <ActivityBar />
        <Sidebar />
        
        <div className="flex-1 flex flex-col overflow-hidden relative">
          <Editor />

          {/* Terminal */}
          <div className="h-48 bg-[#0A0F1A] border-t border-slate-800 flex flex-col">
            <div className="h-8 bg-[#111827] border-b border-slate-900 flex items-center px-4 gap-6">
              <div className="text-[10px] font-bold text-blue-400 border-b border-blue-400 h-full flex items-center px-1">
                TERMINAL
                {!isFeedbackOpen && isCommitted && !isSubmitted && (
                  <div className="ml-2 w-2 h-2 bg-amber-500 rounded-full animate-pulse-subtle" />
                )}
              </div>
              <div className="text-[10px] font-bold text-slate-500 hover:text-slate-300 cursor-pointer h-full flex items-center px-1">
                OUTPUT
              </div>
              <div className="text-[10px] font-bold text-slate-500 hover:text-slate-300 cursor-pointer h-full flex items-center px-1">
                DEBUG CONSOLE
              </div>
            </div>
            <div className="flex-1 p-4 font-mono text-xs overflow-y-auto">
              {terminalLines.map((line, i) => (
                <div key={i} className={line.startsWith('$') ? 'text-emerald-400' : line.includes('DX Signal') ? 'text-amber-400 italic mt-2' : 'text-slate-400'}>
                  {line}
                </div>
              ))}
              <div className="mt-4">
                <button 
                  onClick={handleCommit}
                  disabled={isCommitted}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded text-xs font-medium transition-all ${
                    isCommitted 
                      ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 cursor-default' 
                      : 'bg-blue-600 text-white hover:bg-blue-500 active:scale-95 shadow-lg shadow-blue-500/20'
                  }`}
                >
                  {isCommitted ? <CheckCircle2 size={14} /> : <GitBranch size={14} />}
                  {isCommitted ? 'Committed successfully' : 'git commit -m "feat: add createRepo endpoint"'}
                </button>
              </div>
            </div>
          </div>

          {/* Feedback Panel Overlay */}
          <AnimatePresence>
            {isFeedbackOpen && (
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute top-0 right-0 bottom-0 w-80 bg-[#0F1E30] border-l border-blue-500/30 shadow-2xl z-50 flex flex-col"
              >
                <div className="h-12 bg-[#0D2137] border-b-4 border-blue-500 flex items-center justify-between px-4">
                  <div className="flex items-center gap-2">
                    <Activity size={16} className="text-blue-400" />
                    <span className="text-xs font-bold text-blue-100">DX Signal Check-in</span>
                  </div>
                  <button 
                    onClick={() => setIsFeedbackOpen(false)}
                    className="text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-6">
                  {!isSubmitted ? (
                    <>
                      <div className="bg-[#0B1929] border border-blue-500/20 border-l-4 border-l-blue-500 rounded-r p-4">
                        <div className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-2">We Noticed</div>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          You rephrased the same Copilot prompt <span className="text-blue-400 font-bold">4 times</span> before accepting a suggestion on <code className="text-blue-300 bg-blue-900/40 px-1 rounded">createRepo()</code>
                        </p>
                        <div className="flex gap-2 mt-3">
                          <span className="text-[9px] font-bold bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">Consistent signal</span>
                          <span className="text-[9px] font-bold bg-cyan-600/20 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/20">threshold ×4</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4">
                        <label className="text-sm font-semibold text-slate-100">Did Copilot's suggestions match what you had in mind?</label>
                        <div className="flex justify-between items-start gap-1">
                          {[1, 2, 3, 4, 5].map((val) => {
                            const colors = [
                              'border-red-500 text-red-500',
                              'border-orange-500 text-orange-500',
                              'border-amber-500 text-amber-500',
                              'border-lime-500 text-lime-500',
                              'border-emerald-500 text-emerald-500'
                            ];
                            const bgColors = [
                              'bg-red-500',
                              'bg-orange-500',
                              'bg-amber-500',
                              'bg-lime-500',
                              'bg-emerald-500'
                            ];
                            const labels = ['Not at all', 'Rarely', 'Sometimes', 'Mostly', 'Exactly'];
                            
                            return (
                              <button 
                                key={val}
                                onClick={() => setLikert1(val as LikertValue)}
                                className="flex flex-col items-center gap-2 flex-1 group"
                              >
                                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                                  likert1 === val ? `${bgColors[val-1]} text-white border-transparent scale-110` : `${colors[val-1]} hover:scale-105`
                                }`}>
                                  {likert1 === val && <CheckCircle2 size={14} />}
                                </div>
                                <span className="text-[9px] text-slate-500 text-center leading-tight group-hover:text-slate-300">{labels[val-1]}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="h-px bg-slate-800" />

                      <div className="flex flex-col gap-3">
                        <label className="text-xs font-semibold text-slate-400">Was this area of the codebase familiar to you?</label>
                        <div className="flex flex-col gap-2">
                          {['Yes, very', 'Somewhat', 'Not really'].map((option) => (
                            <button
                              key={option}
                              onClick={() => setFamiliarity(option)}
                              className={`w-full py-2 px-3 text-left text-xs rounded border transition-all ${
                                familiarity === option 
                                  ? 'bg-blue-600 border-blue-500 text-white' 
                                  : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex-1 flex flex-col items-center justify-center text-center gap-4"
                    >
                      <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500 mb-2">
                        <CheckCircle2 size={40} />
                      </div>
                      <h3 className="text-lg font-bold text-emerald-400">Thanks for the feedback</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        This helps improve signal accuracy for your team.<br />
                        <span className="text-xs mt-4 block text-slate-500 italic">Next check-in: only if another threshold is crossed.</span>
                      </p>
                    </motion.div>
                  )}
                </div>

                {!isSubmitted && (
                  <div className="p-4 border-t border-slate-800 bg-[#0D2137]/50 flex flex-col gap-3">
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setIsFeedbackOpen(false)}
                        className="px-4 py-2 text-xs font-medium text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        Skip
                      </button>
                      <button 
                        onClick={handleSubmit}
                        disabled={!likert1 && !familiarity}
                        className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 text-white text-xs font-bold py-2 rounded transition-all flex items-center justify-center gap-2"
                      >
                        Submit Feedback
                        <ChevronRight size={14} />
                      </button>
                    </div>
                    <div className="text-[10px] text-slate-600 text-center flex items-center justify-center gap-1">
                      <Command size={10} />
                      Optional · 2 questions · ~10s
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer / Status Bar */}
      <div className="h-6 bg-blue-600 flex items-center px-3 justify-between text-[10px] font-medium text-white">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <GitBranch size={10} />
            <span>main*</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-white/20 rounded-full" />
            <span>0 Errors</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-white/20 rounded-full" />
            <span>0 Warnings</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span>UTF-8</span>
          <span>TypeScript JSX</span>
          <div className="flex items-center gap-1">
            <CheckCircle2 size={10} />
            <span>Prettier</span>
          </div>
        </div>
      </div>
    </div>
  );
}
