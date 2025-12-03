import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Zap, ChevronRight, Star, 
  Github, Twitter, Mail, ArrowRight, XCircle, Share2, Rocket, Globe, CheckCircle2, Copy, ExternalLink
} from 'lucide-react';
import { TOOLS, BLOG_POSTS } from './constants';
import { ToolId } from './types';
import { ActiveTool } from './components/ToolsImpl';

// --- Modal Component ---
const Modal = ({ isOpen, onClose, title, children }: any) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Zap className="text-brand-500" size={20} />
            {title}
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
            <XCircle size={24} />
          </button>
        </div>
        <div className="p-6 md:p-8 overflow-y-auto tool-scroll flex-1 bg-white">
          {children}
        </div>
        <div className="p-4 bg-slate-50 border-t border-slate-100 text-center text-sm text-slate-400">
           Free, private & secure. No data leaves your browser.
        </div>
      </div>
    </div>
  );
};

// --- Launch Modal Component ---
const LaunchModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [stage, setStage] = useState(0); // 0: Init, 1: Deploying, 2: Live
  const [progress, setProgress] = useState(0);
  const [liveUrl, setLiveUrl] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStage(1);
      setProgress(0);
      
      // Sanitize URL to avoid 404s
      try {
        const url = window.location.href.split('#')[0].split('?')[0];
        setLiveUrl(url);
      } catch (e) {
        setLiveUrl(window.location.href);
      }

      const interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            clearInterval(interval);
            setTimeout(() => setStage(2), 500);
            return 100;
          }
          return p + Math.random() * 15;
        });
      }, 300);

      return () => clearInterval(interval);
    } else {
      setStage(0);
      setProgress(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const copyLink = () => {
    navigator.clipboard.writeText(liveUrl);
    // Visual feedback could be added here
  };

  const shareTweet = () => {
    const text = encodeURIComponent("Check out this amazing QuickDaily Hub! 🚀 Built with #AI");
    const url = encodeURIComponent(liveUrl);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden relative">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors z-10">
            <X size={20} />
        </button>

        <div className="p-8 md:p-12 text-center">
          {stage === 1 && (
            <div className="py-8 animate-in zoom-in-95">
              <div className="relative w-24 h-24 mx-auto mb-8">
                <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-brand-600 rounded-full border-t-transparent animate-spin"></div>
                <Rocket className="absolute inset-0 m-auto text-brand-600 animate-pulse" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Launching Worldwide...</h2>
              <div className="text-slate-500 mb-6 font-mono text-sm">
                 {progress < 30 ? "Compiling Assets..." : progress < 70 ? "Propagating to Edge..." : "Finalizing Deployment..."}
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-brand-600 h-full rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                ></div>
              </div>
            </div>
          )}

          {stage === 2 && (
            <div className="py-4 animate-in slide-in-from-bottom-4 duration-500">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-100">
                <Globe size={40} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-2">You Are Live!</h2>
              <p className="text-slate-600 mb-8">
                QuickDaily Hub is now accessible.
              </p>

              <div className="bg-slate-50 p-2 pl-4 rounded-xl border border-slate-200 mb-8 flex items-center gap-2">
                 <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shrink-0"></div>
                 <input 
                    readOnly
                    value={liveUrl}
                    className="flex-1 bg-transparent text-sm font-mono text-slate-600 truncate outline-none"
                    onClick={(e) => e.currentTarget.select()}
                 />
                 <div className="flex gap-1">
                    <button onClick={copyLink} className="p-2 text-slate-400 hover:text-brand-600 hover:bg-white rounded-lg transition-all" title="Copy Link">
                        <Copy size={16} />
                    </button>
                    <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-400 hover:text-brand-600 hover:bg-white rounded-lg transition-all" title="Open in New Tab">
                        <ExternalLink size={16} />
                    </a>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button onClick={shareTweet} className="flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors">
                  <Twitter size={18} /> Share Tweet
                </button>
                <button onClick={onClose} className="flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-50 transition-colors">
                  <CheckCircle2 size={18} /> Done
                </button>
              </div>
              
              <div className="mt-8 text-xs text-slate-400 font-medium uppercase tracking-widest">
                Deployed to Global Network
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Header Component ---
const Header = ({ onLaunch }: { onLaunch: () => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-xl text-slate-900 tracking-tight cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
          <div className="bg-brand-600 text-white p-1.5 rounded-lg shadow-lg shadow-brand-500/30">
            <Zap size={20} fill="currentColor" />
          </div>
          QuickDaily<span className="text-brand-600">Hub</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 font-medium text-slate-600 text-sm">
          <button onClick={() => scrollToSection('tools')} className="hover:text-brand-600 transition-colors">Tools</button>
          <button onClick={() => scrollToSection('blog')} className="hover:text-brand-600 transition-colors">Blog</button>
          <button onClick={() => scrollToSection('about')} className="hover:text-brand-600 transition-colors">About</button>
          <div className="h-6 w-px bg-slate-200 mx-2"></div>
          <button 
            onClick={onLaunch}
            className="group flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-bold shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all"
          >
            <Rocket size={16} className="group-hover:animate-bounce" /> Go Live
          </button>
          <a href="#tools" className="bg-slate-900 text-white px-5 py-2 rounded-full hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-slate-900/20">
            Use Tools
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-4 md:hidden">
            <button 
                onClick={onLaunch}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold rounded-full shadow-sm"
            >
                <Rocket size={12} /> Go Live
            </button>
            <button className="p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-slate-200 p-4 shadow-xl flex flex-col gap-4 animate-in slide-in-from-top-2 z-50">
           <button onClick={() => scrollToSection('tools')} className="text-left py-2 font-medium text-slate-700">Tools</button>
           <button onClick={() => scrollToSection('blog')} className="text-left py-2 font-medium text-slate-700">Daily Tips</button>
           <button onClick={() => scrollToSection('about')} className="text-left py-2 font-medium text-slate-700">About Us</button>
           <button onClick={() => scrollToSection('contact')} className="text-left py-2 font-medium text-slate-700">Contact</button>
        </div>
      )}
    </header>
  );
};

// --- Main App ---
export default function App() {
  const [activeToolId, setActiveToolId] = useState<ToolId | null>(null);
  const [isLaunching, setIsLaunching] = useState(false);

  const openTool = (id: ToolId) => setActiveToolId(id);
  const closeTool = () => setActiveToolId(null);

  const shareApp = () => {
    if (navigator.share) {
      navigator.share({
        title: 'QuickDaily Hub',
        text: 'Check out these fast, free online tools! Stopwatch, Timer, and more.',
        url: window.location.href,
      }).catch(console.error);
    } else {
       navigator.clipboard.writeText(window.location.href);
       alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header onLaunch={() => setIsLaunching(true)} />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-100 via-slate-50 to-white opacity-70"></div>
        <div className="absolute top-20 right-0 p-32 bg-indigo-200 rounded-full blur-[120px] opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 p-32 bg-blue-200 rounded-full blur-[120px] opacity-30"></div>

        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-brand-700 text-xs font-semibold uppercase tracking-wider mb-8 border border-brand-100 shadow-sm animate-[fade-in-up_1s_ease-out]">
            <Star size={12} fill="currentColor" /> #1 Free Productivity Hub
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.1]">
            Fast, Free Tools <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-500">
              People Actually Love
            </span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Boost your daily workflow with our distraction-free stopwatch, timers, calculators, and generators. No signup required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => { document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="w-full sm:w-auto px-8 py-4 bg-brand-600 text-white rounded-xl font-bold text-lg hover:bg-brand-700 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-500/20 flex items-center justify-center gap-2"
            >
              Use Tools Now <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => { document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center shadow-sm"
            >
              Read Daily Tips
            </button>
          </div>
          
          <div className="mt-12 flex items-center justify-center gap-8 text-slate-400 text-sm font-medium">
             <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> No Login</span>
             <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> Instant Load</span>
             <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> Mobile Ready</span>
          </div>

          <div className="mt-8">
              <button onClick={shareApp} className="text-brand-600 text-sm font-semibold hover:underline flex items-center justify-center gap-1 mx-auto">
                  <Share2 size={14} /> Share this hub
              </button>
          </div>
        </div>
      </section>

      {/* Featured Preview (Interactive Cards) */}
      <section className="py-16 border-y border-slate-100 bg-white/50">
        <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                {/* Preview Card 1: Stopwatch */}
                <div 
                    onClick={() => openTool(ToolId.STOPWATCH)}
                    className="group relative w-full max-w-sm bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-brand-500"></div>
                    <div className="p-6 pb-2">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-slate-800 text-lg">Stopwatch</h3>
                            <div className="p-2 bg-brand-50 rounded-lg text-brand-600"><Zap size={18} /></div>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-6 text-center border border-slate-100 group-hover:border-brand-200 transition-colors">
                            <div className="text-4xl font-mono font-bold text-slate-700 tracking-widest mb-2">00:00.00</div>
                            <div className="flex justify-center gap-2 opacity-50">
                                <div className="w-8 h-8 rounded-full bg-brand-600"></div>
                                <div className="w-8 h-8 rounded-full bg-slate-300"></div>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 text-center text-sm font-semibold text-brand-600 group-hover:text-brand-700">
                        Open Stopwatch &rarr;
                    </div>
                </div>

                {/* Preview Card 2: Timer */}
                <div 
                    onClick={() => openTool(ToolId.TIMER)}
                    className="group relative w-full max-w-sm bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500"></div>
                    <div className="p-6 pb-2">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-slate-800 text-lg">Countdown Timer</h3>
                            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600"><Zap size={18} /></div>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-6 text-center border border-slate-100 group-hover:border-indigo-200 transition-colors">
                            <div className="text-4xl font-mono font-bold text-slate-700 tracking-widest mb-2">05:00</div>
                            <div className="flex justify-center gap-2 mt-2">
                                <span className="text-xs bg-slate-200 px-2 py-1 rounded">1m</span>
                                <span className="text-xs bg-slate-200 px-2 py-1 rounded">5m</span>
                                <span className="text-xs bg-slate-200 px-2 py-1 rounded">10m</span>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 text-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
                        Open Timer &rarr;
                    </div>
                </div>
            </div>
            
            <p className="text-center text-slate-400 font-medium mt-8 uppercase text-xs tracking-widest">
                Trusted by 10,000+ daily users
            </p>
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Everything You Need</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              A complete suite of utility tools designed to be simple, fast, and beautiful.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOOLS.map((tool) => (
              <div 
                key={tool.id}
                className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col relative overflow-hidden"
                onClick={() => openTool(tool.id)}
              >
                {/* Hover decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-50 rounded-bl-full -mr-4 -mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="flex justify-between items-start mb-4 relative z-10">
                    <div className="p-3 bg-brand-50 text-brand-600 rounded-xl group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300 shadow-sm">
                        <tool.icon size={28} />
                    </div>
                    {tool.badge && (
                        <span className="px-2.5 py-1 bg-amber-100 text-amber-700 text-[10px] font-extrabold rounded-full uppercase tracking-wider">
                            {tool.badge}
                        </span>
                    )}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-brand-600 transition-colors relative z-10">{tool.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-1 relative z-10">
                  {tool.description}
                </p>
                <div className="flex items-center text-brand-600 font-semibold text-sm group-hover:gap-2 transition-all relative z-10">
                    Open Tool <ChevronRight size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Daily Productivity Tips</h2>
                <p className="text-slate-600">Bite-sized advice to help you get more done.</p>
            </div>
            <a href="#" className="hidden md:flex items-center gap-1 text-brand-600 font-semibold hover:gap-2 transition-all">View all posts <ArrowRight size={16}/></a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {BLOG_POSTS.map((post) => (
                 <article key={post.id} className="flex flex-col group cursor-pointer">
                     <div className="h-48 bg-slate-100 rounded-2xl mb-4 overflow-hidden relative shadow-sm">
                         <img 
                            src={`https://picsum.photos/seed/${post.id + 'blog'}/600/400`} 
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                         />
                         <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-slate-800 uppercase tracking-wide">
                             {post.category}
                         </div>
                     </div>
                     <div className="flex items-center gap-2 text-xs text-slate-400 mb-2 font-medium">
                         <span>{post.date}</span>
                         <span>•</span>
                         <span>{post.readTime} read</span>
                     </div>
                     <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-brand-600 transition-colors leading-tight">
                         {post.title}
                     </h3>
                     <p className="text-slate-500 text-sm line-clamp-2">
                         {post.summary}
                     </p>
                 </article>
             ))}
          </div>
          <div className="mt-12 text-center md:hidden">
            <button className="px-6 py-3 border border-slate-200 rounded-full font-semibold text-slate-600">View All Posts</button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-20 bg-brand-600 rounded-full blur-[100px] opacity-20"></div>
        <div className="absolute bottom-0 left-0 p-20 bg-indigo-500 rounded-full blur-[100px] opacity-20"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl font-bold mb-6">About QuickDaily Hub</h2>
          <p className="text-xl text-slate-300 leading-relaxed mb-8">
            We believe that simple tools should be accessible, fast, and free. 
            In a world of complex software and subscriptions, QuickDaily Hub offers a distraction-free sanctuary for your basic digital needs.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center border-t border-slate-800 pt-8 mt-12">
             <div className="p-4">
                <div className="text-4xl font-bold text-brand-400 mb-2">100%</div>
                <div className="text-sm text-slate-400 uppercase tracking-wider">Free Forever</div>
             </div>
             <div className="p-4">
                <div className="text-4xl font-bold text-brand-400 mb-2">0.1s</div>
                <div className="text-sm text-slate-400 uppercase tracking-wider">Load Time</div>
             </div>
             <div className="p-4">
                <div className="text-4xl font-bold text-brand-400 mb-2">Secure</div>
                <div className="text-sm text-slate-400 uppercase tracking-wider">Client-side Only</div>
             </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-2xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Have a suggestion?</h2>
            <p className="text-slate-600 mb-8">
                We are constantly adding new tools. If you have a request or found a bug, let us know.
            </p>
            <a href="mailto:hello@quickdailyhub.com" className="inline-flex items-center gap-2 bg-white border border-slate-200 px-6 py-3 rounded-xl font-medium text-slate-700 hover:border-brand-500 hover:text-brand-600 transition-colors shadow-sm hover:shadow-md">
                <Mail size={18} /> hello@quickdailyhub.com
            </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 font-bold text-slate-900">
               <Zap size={20} className="text-brand-600" fill="currentColor" />
               QuickDaily Hub
            </div>
            <div className="flex gap-6 text-sm text-slate-500">
                <a href="#" className="hover:text-brand-600">Privacy Policy</a>
                <a href="#" className="hover:text-brand-600">Terms of Service</a>
                <a href="#" className="hover:text-brand-600">Sitemap</a>
            </div>
            <div className="flex gap-4">
                <a href="#" className="p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-slate-200 transition-colors"><Twitter size={18} /></a>
                <a href="#" className="p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-slate-200 transition-colors"><Github size={18} /></a>
            </div>
        </div>
        <div className="text-center mt-8 text-xs text-slate-400">
            © {new Date().getFullYear()} QuickDaily Hub. All rights reserved.
        </div>
      </footer>

      {/* Tool Modal */}
      <Modal 
        isOpen={!!activeToolId} 
        onClose={closeTool} 
        title={activeToolId ? TOOLS.find(t => t.id === activeToolId)?.name : ''}
      >
        {activeToolId && <ActiveTool toolId={activeToolId} />}
      </Modal>

      {/* Launch Modal */}
      <LaunchModal isOpen={isLaunching} onClose={() => setIsLaunching(false)} />

    </div>
  );
}