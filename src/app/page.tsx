import React from 'react';

export default function BloomLedgerLanding() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-stone-900 font-serif selection:bg-emerald-200 relative">
      {/* Parchment background with a subtle technical grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080801a_1px,transparent_1px),linear-gradient(to_bottom,#8080801a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0" />
      
      {/* Hero Section */}
      <header className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 text-center z-10 pt-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs tracking-widest text-stone-500 mb-6 uppercase border-b border-stone-300 pb-2 inline-block">
            Project Ref: 001 // The Bloom Ledger
          </div>
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-6 text-[#1A3626]">
            THE BLOOM LEDGER
          </h1>
          <p className="text-xl md:text-2xl font-light mb-10 text-stone-600 font-serif italic">
            "We will regenerate the earth by selling its beauty."
          </p>
          <div className="aspect-video w-full max-w-3xl mx-auto shadow-2xl rounded-sm overflow-hidden border border-stone-300 bg-stone-100 p-2">
            <iframe 
              className="w-full h-full border border-stone-200"
              src="https://www.youtube.com/embed/m_C2Y4jlSqw?si=eagu1XDWx2JyA5_S" 
              title="The Bloom Ledger Sizzle Reel" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen>
            </iframe>
          </div>
        </div>
      </header>

      {/* The System Architecture */}
      <section className="py-24 px-6 relative z-10 border-t border-stone-300 bg-white/50 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-serif text-center mb-16 text-[#1A3626]">System Architecture</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center font-mono">
            {/* Box 1 */}
            <div className="p-8 border border-stone-300 bg-[#FDFBF7] relative">
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-stone-500" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-stone-500" />
              <div className="text-xs text-stone-400 mb-4">PHASE 01</div>
              <h3 className="text-lg font-bold mb-4 text-[#1A3626]">INVENTORY / CAPTURE</h3>
              <p className="text-stone-600 text-sm">Every plant entering the greenhouse is a data point.</p>
            </div>
            {/* Box 2 */}
            <div className="p-8 border border-stone-300 bg-[#FDFBF7] relative">
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-stone-500" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-stone-500" />
              <div className="text-xs text-stone-400 mb-4">PHASE 02</div>
              <h3 className="text-lg font-bold mb-4 text-[#1A3626]">THE KNOWLEDGE GARDEN</h3>
              <p className="text-stone-600 text-sm">Turning biological data into digital stories and AI training data.</p>
            </div>
            {/* Box 3 */}
            <div className="p-8 border border-stone-300 bg-[#FDFBF7] relative">
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-stone-500" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-stone-500" />
              <div className="text-xs text-stone-400 mb-4">PHASE 03</div>
              <h3 className="text-lg font-bold mb-4 text-[#1A3626]">THE SHOW / SALES</h3>
              <p className="text-stone-600 text-sm">A centralized documentary engine that feeds global sales.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Crowdfunding Tiers */}
      <section className="py-24 px-6 relative z-10 bg-[#1A3626] text-[#FDFBF7]">
        <div className="max-w-5xl mx-auto">
          <div className="font-mono text-xs tracking-widest text-emerald-400 mb-4 text-center uppercase">
            Action Item: Sign the Ledger. Let's begin.
          </div>
          <h2 className="text-4xl font-serif text-center mb-16 text-emerald-50">Botanical Engineering Funding</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
            {/* Tier 1 */}
            <div className="p-6 border border-emerald-800 bg-[#14291D] hover:border-emerald-500 transition-colors flex flex-col">
              <h3 className="text-xl font-bold mb-2">$25 - $75</h3>
              <p className="text-emerald-200/70 text-sm mb-6 flex-grow">Early access + credits + Ledger badge</p>
              <button className="w-full py-3 bg-[#FDFBF7] text-[#1A3626] hover:bg-emerald-100 transition-colors text-sm font-bold uppercase tracking-wider">Pledge Support</button>
            </div>
            
            {/* Tier 2 */}
            <div className="p-6 border border-emerald-800 bg-[#14291D] hover:border-emerald-500 transition-colors flex flex-col">
              <h3 className="text-xl font-bold mb-2">$100 - $250</h3>
              <p className="text-emerald-200/70 text-sm mb-6 flex-grow">Behind-scenes Ledger Entries + Q&A</p>
              <button className="w-full py-3 bg-[#FDFBF7] text-[#1A3626] hover:bg-emerald-100 transition-colors text-sm font-bold uppercase tracking-wider">Pledge Support</button>
            </div>

            {/* Tier 3 */}
            <div className="p-6 border border-emerald-400 bg-[#1A3626] flex flex-col relative">
              <div className="absolute top-0 right-0 bg-emerald-400 text-[#1A3626] text-[10px] font-bold px-2 py-1">POPULAR</div>
              <h3 className="text-xl font-bold mb-2">$500 - $2,500</h3>
              <p className="text-emerald-200/70 text-sm mb-6 flex-grow">Collector tier: prints, care packs, VIP tours</p>
              <button className="w-full py-3 bg-emerald-500 text-white hover:bg-emerald-400 transition-colors text-sm font-bold uppercase tracking-wider">Pledge Support</button>
            </div>

            {/* Tier 4 */}
            <div className="p-6 border border-amber-600 bg-[#14291D] hover:border-amber-400 transition-colors flex flex-col">
              <h3 className="text-xl font-bold mb-2 text-amber-500">$5,000+</h3>
              <p className="text-emerald-200/70 text-sm mb-6 flex-grow">Executive Producer: tours, sessions, updates</p>
              <button className="w-full py-3 border border-amber-600 text-amber-500 hover:bg-amber-600 hover:text-white transition-colors text-sm font-bold uppercase tracking-wider">Become an EP</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}