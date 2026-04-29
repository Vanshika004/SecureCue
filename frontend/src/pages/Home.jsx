import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, BellRing, CheckCircle, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-6 px-4 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold tracking-widest uppercase">
            System Online // Threat Monitoring Active
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6 uppercase">
            Is your data <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 drop-shadow-[0_0_10px_rgba(0,240,255,0.5)]">floating on the dark web?</span>
          </h1>
          <p className="text-xl text-cyan-100/70 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            SecureCue monitors your digital footprint and intercepts data breach signatures. No jargon, just clear extraction protocols to secure your accounts.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link 
              to="/scanner" 
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-gray-950 rounded uppercase font-bold text-lg shadow-[0_0_20px_rgba(0,240,255,0.6)] hover:shadow-[0_0_30px_rgba(0,240,255,0.8)] transition-all flex items-center group w-full sm:w-auto justify-center tracking-widest"
            >
              Init Scan
              <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/register" 
              className="px-8 py-4 bg-transparent text-cyan-400 border border-cyan-500/50 hover:bg-cyan-500/10 rounded uppercase font-bold text-lg transition-all w-full sm:w-auto justify-center text-center tracking-widest"
            >
              Set Alerts
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4 uppercase tracking-widest">Cybersecurity Protocol</h2>
            <p className="text-cyan-500/70 max-w-2xl mx-auto">Automated threat detection and guided neutralization.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-gray-900/50 backdrop-blur border border-pink-500/20 p-8 rounded hover:border-pink-500/60 hover:shadow-[0_0_25px_rgba(255,0,85,0.15)] transition-all group">
              <div className="bg-pink-500/10 w-14 h-14 rounded flex items-center justify-center mb-6 group-hover:bg-pink-500/20 transition-colors">
                <ShieldAlert className="h-7 w-7 text-pink-500 drop-shadow-[0_0_5px_rgba(255,0,85,0.8)]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wider">Breach Detection</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                We instantly scan known data breaches across the network to identify if your credentials or private vectors have been compromised.
              </p>
            </div>

            <div className="bg-gray-900/50 backdrop-blur border border-yellow-500/20 p-8 rounded hover:border-yellow-500/60 hover:shadow-[0_0_25px_rgba(255,215,0,0.15)] transition-all group">
              <div className="bg-yellow-500/10 w-14 h-14 rounded flex items-center justify-center mb-6 group-hover:bg-yellow-500/20 transition-colors">
                <CheckCircle className="h-7 w-7 text-yellow-400 drop-shadow-[0_0_5px_rgba(255,215,0,0.8)]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wider">Guided Override</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Bypass complex diagnostics. We supply exact action-protocols required to secure your nodes and terminate unauthorized access.
              </p>
            </div>

            <div className="bg-gray-900/50 backdrop-blur border border-cyan-500/20 p-8 rounded hover:border-cyan-500/60 hover:shadow-[0_0_25px_rgba(0,240,255,0.15)] transition-all group">
              <div className="bg-cyan-500/10 w-14 h-14 rounded flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors">
                <BellRing className="h-7 w-7 text-cyan-400 drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wider">24/7 Uplink</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Continuous background surveillance. Our systems monitor your vectors and trigger immediate alerts if new anomalies are detected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Guidance / How it works Section */}
      <section className="py-20 relative z-10 bg-gray-950 border-t border-cyan-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4 uppercase tracking-widest">System Guidance</h2>
            <p className="text-cyan-500/70 max-w-2xl mx-auto">Follow these protocols to ensure maximum security of your digital footprint.</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded bg-cyan-900/50 border border-cyan-500/50 flex items-center justify-center text-cyan-400 font-mono text-xl font-bold shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                  01
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wider">Initialize Scan</h3>
                  <p className="text-gray-400 font-light leading-relaxed">Enter your primary email vector into the Scanner. The system will cross-reference it with our live database of compromised nodes.</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded bg-yellow-900/50 border border-yellow-500/50 flex items-center justify-center text-yellow-400 font-mono text-xl font-bold shadow-[0_0_15px_rgba(255,215,0,0.2)]">
                  02
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wider">Analyze Threat Level</h3>
                  <p className="text-gray-400 font-light leading-relaxed">Review your assigned Risk Score. Pay close attention to what specific data was exposed—passwords require immediate override protocols.</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded bg-pink-900/50 border border-pink-500/50 flex items-center justify-center text-pink-400 font-mono text-xl font-bold shadow-[0_0_15px_rgba(255,0,85,0.2)]">
                  03
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wider">Execute Countermeasures</h3>
                  <p className="text-gray-400 font-light leading-relaxed">Follow the step-by-step Action Protocol provided in your Dashboard. Change compromised passwords and enable multi-factor authentication (MFA).</p>
                </div>
              </div>
            </div>
            
            <div className="mt-16 text-center">
              <Link 
                to="/register" 
                className="inline-block px-10 py-4 bg-transparent border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-gray-950 rounded uppercase font-bold text-sm tracking-widest transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.8)]"
              >
                Engage Defense Systems Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
