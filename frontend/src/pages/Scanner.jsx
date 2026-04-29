import React, { useState } from 'react';
import { breachService } from '../services/api';
import { Search, ShieldAlert, ShieldCheck, AlertTriangle, ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Scanner = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleScan = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setError(null);
    try {
      const res = await breachService.publicCheck(email);
      setResult(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred during scanning.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-white mb-4 uppercase tracking-widest drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]">Data Breach Scanner</h1>
        <p className="text-cyan-500/80">Input target email vector to cross-reference with known compromised databases.</p>
      </div>

      <div className="bg-gray-900/60 backdrop-blur-md rounded border border-cyan-900/50 shadow-[0_0_25px_rgba(0,240,255,0.05)] p-6 md:p-10 mb-8 max-w-2xl mx-auto">
        <form onSubmit={handleScan} className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-cyan-500" />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block w-full pl-11 pr-4 py-4 bg-gray-950/80 border border-cyan-500/30 rounded text-cyan-50 focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all font-mono placeholder-cyan-800"
              placeholder="target_email@node.net"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-gray-950 rounded font-bold transition-all disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap uppercase tracking-widest shadow-[0_0_15px_rgba(0,240,255,0.5)] hover:shadow-[0_0_25px_rgba(0,240,255,0.8)]"
          >
            {loading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Execute'}
          </button>
        </form>
        {error && <p className="text-pink-500 mt-4 text-center font-mono text-sm tracking-widest uppercase">ERROR: {error}</p>}
      </div>

      {result && (
        <div className="animate-fade-in-up">
          {/* Risk Summary Card */}
          <div className={`rounded p-8 mb-8 text-center shadow-[0_0_30px_rgba(0,0,0,0.5)] border ${
            result.riskLevel === 'Low Risk' ? 'bg-gray-900/80 border-green-500 text-green-400 shadow-[inset_0_0_20px_rgba(0,255,102,0.1)]' :
            result.riskLevel === 'Medium Risk' ? 'bg-gray-900/80 border-yellow-500 text-yellow-400 shadow-[inset_0_0_20px_rgba(255,215,0,0.1)]' : 
            'bg-gray-900/80 border-pink-500 text-pink-500 shadow-[inset_0_0_20px_rgba(255,0,85,0.1)]'
          }`}>
            <div className="flex justify-center mb-4">
              {result.riskLevel === 'Low Risk' ? (
                <ShieldCheck className="h-16 w-16 drop-shadow-[0_0_10px_rgba(0,255,102,0.8)]" />
              ) : result.riskLevel === 'Medium Risk' ? (
                <AlertTriangle className="h-16 w-16 drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]" />
              ) : (
                <ShieldAlert className="h-16 w-16 drop-shadow-[0_0_10px_rgba(255,0,85,0.8)]" />
              )}
            </div>
            <h2 className="text-3xl font-black mb-2 uppercase tracking-wider">
              {result.breachesCount === 0 
                ? "Systems Clear. No Breaches Found." 
                : `WARNING: Compromised in ${result.breachesCount} datasets.`}
            </h2>
            <p className="text-lg opacity-80 font-mono">
              RISK_LEVEL: <span className="font-bold">[{result.riskLevel}]</span> // SCORE: {result.riskScore}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Recommendations Panel */}
            <div className="md:col-span-1 bg-gray-900/60 backdrop-blur-md rounded shadow-sm border border-cyan-900/50 p-6 self-start sticky top-24">
              <h3 className="text-lg font-bold text-white mb-4 border-b border-cyan-900/50 pb-3 uppercase tracking-wider">Action Protocol:</h3>
              <ul className="space-y-4">
                {result.recommendations.map((rec, index) => (
                  <li key={index} className="flex gap-3 text-cyan-100">
                    <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded bg-cyan-900/50 border border-cyan-500/50 text-cyan-400 font-mono text-xs">
                      0{index + 1}
                    </span>
                    <span className="leading-tight text-sm font-light">{rec}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 p-4 bg-gray-950/50 rounded border border-cyan-900/50">
                <p className="text-xs text-cyan-500/70 mb-3 font-mono uppercase">Enable active monitoring for this vector?</p>
                <Link to="/register" className="flex items-center justify-center w-full py-2 bg-transparent border border-cyan-500 hover:bg-cyan-500/10 rounded text-sm font-bold text-cyan-400 transition-colors uppercase tracking-widest">
                  Initialize Alerts
                </Link>
              </div>
            </div>

            {/* Breaches List */}
            <div className="md:col-span-2 space-y-6">
              <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-widest border-l-4 border-cyan-500 pl-3">Breach Logs</h3>
              {result.breaches.length === 0 ? (
                <div className="bg-gray-900/60 p-8 rounded border border-green-900/50 text-center">
                  <p className="text-green-500/80 font-mono text-sm uppercase">Data stream clean. No compromised signatures detected.</p>
                </div>
              ) : (
                result.breaches.map((breach, idx) => (
                  <div key={idx} className="bg-gray-900/60 p-6 rounded border border-pink-900/30 hover:border-pink-500/50 transition-all shadow-[inset_0_0_15px_rgba(255,0,85,0.02)]">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-lg font-bold text-white uppercase tracking-wider">{breach.Name}</h4>
                        <p className="text-sm text-pink-500/70 font-mono">DATE: {new Date(breach.BreachDate).toLocaleDateString()}</p>
                      </div>
                      <span className="px-3 py-1 bg-pink-950/50 text-pink-500 rounded text-xs font-mono border border-pink-500/30 uppercase tracking-widest">
                        Exposed
                      </span>
                    </div>
                    
                    <div className="mb-4 text-gray-400 text-sm leading-relaxed font-light" dangerouslySetInnerHTML={{ __html: breach.Description }} />
                    
                    <div>
                      <p className="text-xs font-bold text-cyan-600 uppercase tracking-widest mb-2">Compromised Vectors:</p>
                      <div className="flex flex-wrap gap-2">
                        {breach.DataClasses.map((dc, i) => (
                          <span key={i} className={`px-2 py-1 rounded text-xs font-mono uppercase tracking-wider ${
                            dc.toLowerCase().includes('password') 
                              ? 'bg-pink-950/50 text-pink-400 border border-pink-500/50' 
                              : 'bg-gray-950 text-gray-400 border border-gray-700'
                          }`}>
                            {dc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Scanner;
