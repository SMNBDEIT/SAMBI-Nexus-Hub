import React, { useState, useEffect } from 'react';

/**
 * SAMBI Nexus Hub - Developed by SMNB
 * A high-end gaming portal concept for the SAMBI Ecosystem.
 */

interface Game {
  id: number;
  title: string;
  cat: string;
  rating: string;
  img: string;
}

const SAMBI_NexusHub: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [playingGame, setPlayingGame] = useState<Game | null>(null);

  const games: Game[] = [
    { id: 1, title: "Cyber Horizon", cat: "Action", rating: "4.8", img: "🎮" },
    { id: 2, title: "Nebula Drift", cat: "Racing", rating: "4.5", img: "🚀" },
    { id: 3, title: "Ancient Runes", cat: "RPG", rating: "4.9", img: "⚔️" },
    { id: 4, title: "Quantum Logic", cat: "Puzzle", rating: "4.2", img: "🧩" },
    { id: 5, title: "Final Strike", cat: "Action", rating: "4.7", img: "🔫" },
    { id: 6, title: "Eco Builder", cat: "Simulation", rating: "4.4", img: "🌲" },
  ];

  const categories = ['All', 'Action', 'RPG', 'Racing', 'Puzzle', 'Simulation'];

  const filteredGames = activeCategory === 'All' 
    ? games 
    : games.filter(g => g.cat === activeCategory);

  const theme = isDarkMode 
    ? { 
        bg: "bg-[#0f172a]", 
        card: "bg-[#1e293b]", 
        text: "text-[#f8fafc]", 
        secondaryText: "text-[#94a3b8]", 
        border: "border-[#1e293b]",
        cardBorder: "border-[#334155]"
      }
    : { 
        bg: "bg-slate-50", 
        card: "bg-white", 
        text: "text-slate-900", 
        secondaryText: "text-slate-500", 
        border: "border-slate-200",
        cardBorder: "border-slate-200"
      };

  return (
    <div className={`${theme.bg} ${theme.text} min-h-screen transition-all duration-300 font-sans relative overflow-x-hidden`}>
      
      {/* Navbar */}
      <nav className={`h-[72px] px-10 flex justify-between items-center border-b ${theme.border} sticky top-0 backdrop-blur-xl bg-opacity-80 z-50`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#4f46e5] rounded-xl flex items-center justify-center font-black text-xl text-white shadow-[0_4px_12px_rgba(79,70,229,0.3)]">S</div>
          <span className="text-xl font-black tracking-[-0.05em] uppercase">SAMBI <span className="text-[#6366f1] italic">Nexus</span></span>
        </div>
        
        <div className="flex items-center gap-8">
          <div className={`hidden md:flex gap-8 text-sm font-semibold ${theme.secondaryText}`}>
            <span className="cursor-pointer hover:text-white transition-colors">Store</span>
            <span className="cursor-pointer hover:text-white transition-colors">Library</span>
            <span className="cursor-pointer hover:text-white transition-colors">Community</span>
          </div>
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`flex items-center justify-center p-2 rounded-lg transition-colors ${isDarkMode ? 'text-yellow-400' : 'text-[#4f46e5]'}`}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-12 pb-8 px-10 text-center">
        <h2 className="text-[56px] font-black mb-3 tracking-[-0.04em] leading-tight">Level Up with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">SAMBI</span></h2>
        <p className={`${theme.secondaryText} max-w-[600px] mx-auto text-lg leading-relaxed`}>Explore premium gaming experiences curated by SMNB for the SAMBI ecosystem.</p>
      </header>

      {/* Filter Bar */}
      <div className="flex flex-wrap justify-center gap-3 mb-8 px-10">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${
              activeCategory === cat 
              ? 'bg-[#4f46e5] text-white border-[#4f46e5] shadow-[0_4px_12px_rgba(79,70,229,0.3)]' 
              : `${theme.card} ${theme.cardBorder} ${theme.secondaryText} hover:text-white`
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Game Grid */}
      <main className="max-w-[1024px] mx-auto px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-20 flex-grow">
        {filteredGames.map(game => (
          <div 
            key={game.id} 
            className={`${theme.card} border ${theme.cardBorder} rounded-[24px] overflow-hidden group hover:-translate-y-1 transition-all duration-300 shadow-lg`}
          >
            <div className="h-[140px] bg-gradient-to-br from-[#6366f1]/10 to-[#a855f7]/10 flex items-center justify-center text-[54px] group-hover:scale-110 transition-transform duration-500">
              {game.img}
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-extrabold">{game.title}</h3>
                <span className="text-[10px] font-black px-2 py-0.5 bg-[#4f46e5] text-white rounded-[4px] uppercase tracking-wider">{game.cat}</span>
              </div>
              <div className="flex items-center gap-1 text-[#eab308] font-bold text-sm mb-4">
                <span>⭐</span> <span>{game.rating}</span>
              </div>
              <button 
                onClick={() => setPlayingGame(game)}
                className="w-full py-3 bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold rounded-xl transition-all shadow-[0_4px_12px_rgba(79,70,229,0.2)] active:scale-[0.98]"
              >
                Play Now
              </button>
            </div>
          </div>
        ))}
      </main>

      {/* Footer */}
      <footer className={`h-[60px] flex flex-col items-center justify-center border-t ${theme.border} opacity-40 text-[11px] tracking-wider mt-5`}>
        <div>© 2024 SAMBI Ecosystem. Developed by SMNB.</div>
        <div className="mt-1 text-[8px] uppercase tracking-[0.3em]">Inspired by King-of-Gaming</div>
      </footer>

      {/* Game Overlay */}
      {playingGame && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-6 sm:p-10">
          <button 
            onClick={() => setPlayingGame(null)}
            className="absolute top-8 right-8 text-white/50 hover:text-white flex items-center gap-2 text-sm font-bold tracking-widest uppercase"
          >
            Close Session [ESC]
          </button>

          <div className="w-full max-w-4xl h-full max-h-[600px] bg-[#1e293b] border border-white/10 rounded-[32px] overflow-hidden flex flex-col shadow-2xl relative">
             <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{playingGame.img}</span>
                  <div>
                    <h2 className="text-xl font-black uppercase tracking-tight">{playingGame.title}</h2>
                    <p className="text-[10px] font-bold text-[#6366f1] uppercase">{playingGame.cat} Engine v1.0.4</p>
                  </div>
                </div>
                <div className="text-[10px] font-mono text-white/30 hidden sm:block">STATUS: CONNECTION ESTABLISHED // LATENCY: 24MS</div>
             </div>

             <div className="flex-1 flex items-center justify-center bg-black/50 overflow-hidden relative">
                {playingGame.id === 1 ? (
                  <CyberHorizonMiniGame />
                ) : playingGame.id === 4 ? (
                  <QuantumLogicMiniGame />
                ) : (
                  <div className="text-center p-10">
                    <div className="w-16 h-16 border-4 border-[#4f46e5] border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                    <h3 className="text-2xl font-black mb-2 italic">INITIALIZING ASSETS</h3>
                    <p className="text-[#94a3b8] text-sm font-mono">LOADING: {playingGame.title.toUpperCase()} DATA PACKS...</p>
                    <div className="mt-10 max-w-xs mx-auto h-1 bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-[#4f46e5] animate-[loading_3s_infinite]" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                )}
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

const CyberHorizonMiniGame = () => {
  const [status, setStatus] = useState<'idle' | 'waiting' | 'ready' | 'result'>('idle');
  const [startTime, setStartTime] = useState(0);
  const [reactionTime, setReactionTime] = useState(0);

  const startTest = () => {
    setStatus('waiting');
    const delay = 1000 + Math.random() * 3000;
    setTimeout(() => {
      setStatus('ready');
      setStartTime(Date.now());
    }, delay);
  };

  const handleClick = () => {
    if (status === 'waiting') {
      setStatus('idle');
      alert("TOO FAST! Wait for the screen to turn GREEN.");
    } else if (status === 'ready') {
      const time = Date.now() - startTime;
      setReactionTime(time);
      setStatus('result');
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center">
      {status === 'idle' && (
        <button onClick={startTest} className="px-10 py-5 bg-[#4f46e5] text-white font-black rounded-2xl hover:scale-105 transition-transform">
          START REACTION TEST
        </button>
      )}
      {status === 'waiting' && (
        <div onClick={handleClick} className="w-full h-full bg-[#1e293b] flex items-center justify-center cursor-pointer">
          <span className="text-2xl font-black animate-pulse opacity-50">WAIT FOR GREEN...</span>
        </div>
      )}
      {status === 'ready' && (
        <div onClick={handleClick} className="w-full h-full bg-[#22c55e] flex items-center justify-center cursor-pointer shadow-[inset_0_0_100px_rgba(0,0,0,0.2)]">
          <span className="text-4xl font-black text-white">CLICK NOW!</span>
        </div>
      )}
      {status === 'result' && (
        <div className="text-center">
           <p className="text-[#94a3b8] uppercase font-bold text-sm mb-2">Your Reaction Time</p>
           <h3 className="text-7xl font-black mb-10">{reactionTime}ms</h3>
           <button onClick={startTest} className="px-8 py-3 bg-[#4f46e5] text-white font-bold rounded-xl hover:bg-opacity-80">TRY AGAIN</button>
        </div>
      )}
    </div>
  );
};

const QuantumLogicMiniGame = () => {
  const [score, setScore] = useState(0);
  const [target, setTarget] = useState(0);
  const [options, setOptions] = useState<number[]>([]);

  const generateLevel = () => {
    const t = Math.floor(Math.random() * 100);
    setTarget(t);
    const ops = [t];
    while (ops.length < 4) {
      const r = Math.floor(Math.random() * 100);
      if (!ops.includes(r)) ops.push(r);
    }
    setOptions(ops.sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    generateLevel();
  }, []);

  const handleSelect = (val: number) => {
    if (val === target) {
      setScore(s => s + 1);
      generateLevel();
    } else {
      setScore(0);
      alert("LOGIC ERROR DETECTED. Resetting sequence.");
    }
  };

  return (
    <div className="text-center p-8">
      <div className="mb-10">
        <span className="text-[10px] font-mono text-[#6366f1] block mb-2 uppercase tracking-[0.3em]">Neural Target</span>
        <h3 className="text-9xl font-black">{target}</h3>
      </div>
      <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
        {options.map(opt => (
          <button 
            key={opt}
            onClick={() => handleSelect(opt)}
            className="p-6 bg-[#1e293b] border border-white/5 rounded-2xl text-2xl font-bold hover:bg-[#4f46e5] transition-colors"
          >
            {opt}
          </button>
        ))}
      </div>
      <div className="mt-10 font-mono text-[#94a3b8]">CURRENT SCORE: {score}</div>
    </div>
  );
};

export default SAMBI_NexusHub;
