import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-bg text-white font-mono selection:bg-cyan-neon selection:text-black">
      
      {/* NAVBAR */}
      <nav className="w-full border-b border-cyan-neon/20 bg-dark-bg/80 backdrop-blur-md fixed top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-cyan-neon font-bold text-2xl tracking-[0.2em] drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]">
            S A Y R A
          </div>
          <div className="text-xs text-gray-400">v0.4 (Live Mode)</div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-40 pb-20 px-6 flex flex-col items-center justify-center text-center">
        
        {/* The 3-Layer Orb Mimic */}
        <div className="relative w-48 h-48 mb-12 flex items-center justify-center">
          {/* Layer 1: Static Dotted Ring */}
          <div className="absolute w-full h-full rounded-full border-4 border-cyan-neon/30 border-dashed animate-[spin_20s_linear_infinite]"></div>
          {/* Layer 2: Breathing Glow Ring */}
          <div className="absolute w-3/4 h-3/4 rounded-full border-2 border-orange-neon shadow-orange-glow animate-pulse"></div>
          {/* Layer 3: Dark Core */}
          <div className="absolute w-1/2 h-1/2 rounded-full bg-dark-bg border border-cyan-neon shadow-cyan-glow"></div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          100% Offline. <br/>
          <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-neon to-orange-neon">
            Offline Latency Intelligence.
          </span>
        </h1>
        
        <p className="max-w-2xl text-gray-400 text-lg md:text-xl mb-10">
          A highly optimized, hardware-accelerated Heads-Up Display powered by a local neural network. No cloud processing. No subscriptions. Your data never leaves your machine.
        </p>

        {/* DOWNLOAD BUTTON -> REPLACE HREF WITH YOUR R2 BUCKET LINK */}
        <a 
          href="https://huggingface.co/affan-here/SAYRA-Release/resolve/main/SAYRA_Setup_v0.4.exe?download=true" 
          className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-black bg-cyan-neon rounded-sm shadow-cyan-glow transition-all hover:bg-orange-neon hover:shadow-orange-glow"
        >
          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
          </svg>
          DOWNLOAD FOR WINDOWS
          <div className="absolute inset-0 border border-white/20 group-hover:border-transparent pointer-events-none"></div>
        </a>
      </section>

      {/* CRITICAL SMARTSCREEN WARNING */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <div className="border border-orange-neon/50 bg-orange-neon/10 p-6 rounded-md shadow-[0_0_15px_rgba(255,102,0,0.15)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-orange-neon"></div>
          <h3 className="text-orange-neon font-bold text-lg mb-3 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
            </svg>
            INSTALLATION & SECURITY NOTICE
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            SAYRA is an independent software deployment. Because our installer is a newly compiled binary, <strong>Windows Defender SmartScreen</strong> will temporarily flag it as an "unrecognized app." This is a standard Windows behavior for indie applications without expensive enterprise certificates.
          </p>
          <div className="bg-dark-bg/50 border border-gray-800 p-4 text-sm font-mono">
            <span className="text-cyan-neon">Step 1:</span> Run the installer. When the blue warning appears, click <strong>"More info"</strong>.<br/>
            <span className="text-cyan-neon">Step 2:</span> Click the <strong>"Run anyway"</strong> button at the bottom.<br/>
            <span className="text-cyan-neon">Step 3:</span> The setup will seamlessly download the 3.8GB local AI model on first boot.
          </div>
        </div>
      </section>

      {/* TECH SPECS */}
      <section className="border-t border-gray-900 bg-black/50 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          <div className="border border-cyan-neon/20 p-6 rounded-sm hover:border-cyan-neon/50 transition-colors">
            <div className="text-cyan-neon text-2xl mb-4">01</div>
            <h4 className="font-bold text-lg mb-2">Hardware Accelerated</h4>
            <p className="text-gray-400 text-sm">60FPS cinematic HUD running on direct GPU composition. Near-zero RAM footprint during idle state.</p>
          </div>
          <div className="border border-orange-neon/20 p-6 rounded-sm hover:border-orange-neon/50 transition-colors">
            <div className="text-orange-neon text-2xl mb-4">02</div>
            <h4 className="font-bold text-lg mb-2">Long-Term Memory</h4>
            <p className="text-gray-400 text-sm">Powered by ChromaDB. Sayra remembers your preferences, names, and contexts across sessions permanently.</p>
          </div>
          <div className="border border-cyan-neon/20 p-6 rounded-sm hover:border-cyan-neon/50 transition-colors">
            <div className="text-cyan-neon text-2xl mb-4">03</div>
            <h4 className="font-bold text-lg mb-2">System Interception</h4>
            <p className="text-gray-400 text-sm">Direct Named Pipe IPC communication between the C# frontend and the Llama.cpp Python backbone.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full text-center py-8 border-t border-gray-900 text-gray-600 text-xs">
        <p>SAYRA Neural Link Architecture © 2026. End-to-end local processing.</p>
        <br></br><p>Made by TY Computer Students of <a href="https://mmantc.edu.in/" className="hover:text-[#FF6600] transition-colors duration-300">MMANTC</a></p>
      </footer>
    </main>
  );
}