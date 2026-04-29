import React, { useEffect, useState } from 'react';
import { breachService } from '../services/api';
import { ShieldCheck, ShieldAlert, AlertTriangle, Loader2, RefreshCw } from 'lucide-react';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const res = await breachService.getDashboardData();
      setData(res.data.data);
    } catch (err) {
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchDashboardData();
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <Loader2 className="h-12 w-12 text-emerald-500 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center flex-col">
        <p className="text-red-500 text-lg mb-4">{error}</p>
        <button 
          onClick={handleRefresh}
          className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-white uppercase tracking-widest drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]">Security Dashboard</h1>
          <p className="text-cyan-500/80 mt-1 font-mono uppercase text-sm">Automated breach monitoring: <span className="text-green-400 font-bold">ACTIVE</span></p>
        </div>
        <button 
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-2 px-4 py-2 bg-gray-900/60 border border-cyan-500/30 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-900/30 rounded uppercase font-bold text-xs tracking-widest transition-all shadow-sm disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>Sync</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* Risk Score Card */}
        <div className={`col-span-1 md:col-span-1 rounded p-6 shadow-[0_0_20px_rgba(0,0,0,0.5)] flex flex-col justify-between border ${
          data.riskLevel === 'Low Risk' ? 'bg-gray-900/80 border-green-500 text-green-400 shadow-[inset_0_0_20px_rgba(0,255,102,0.1)]' :
          data.riskLevel === 'Medium Risk' ? 'bg-gray-900/80 border-yellow-500 text-yellow-400 shadow-[inset_0_0_20px_rgba(255,215,0,0.1)]' : 
          'bg-gray-900/80 border-pink-500 text-pink-500 shadow-[inset_0_0_20px_rgba(255,0,85,0.1)]'
        }`}>
          <div>
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-sm font-mono tracking-widest uppercase opacity-80">Threat Level</h2>
              {data.riskLevel === 'Low Risk' ? <ShieldCheck className="h-8 w-8 drop-shadow-[0_0_8px_rgba(0,255,102,0.8)]" /> : 
               data.riskLevel === 'Medium Risk' ? <AlertTriangle className="h-8 w-8 drop-shadow-[0_0_8px_rgba(255,215,0,0.8)]" /> : 
               <ShieldAlert className="h-8 w-8 drop-shadow-[0_0_8px_rgba(255,0,85,0.8)]" />}
            </div>
            <div className="text-4xl font-black mb-1 uppercase tracking-wider">{data.riskLevel}</div>
            <p className="opacity-70 text-xs font-mono tracking-widest uppercase">Risk_Score: {data.riskScore}</p>
          </div>
          <div className="mt-6 pt-4 border-t border-current/20">
            <p className="text-sm opacity-90 font-light">
              {data.riskLevel === 'Low Risk' ? 'Vectors secure. No anomalies detected.' :
               data.riskLevel === 'Medium Risk' ? 'Partial compromise detected. Action recommended.' :
               'CRITICAL: Data vectors exposed. Immediate override required!'}
            </p>
          </div>
        </div>

        {/* Action Plan Card */}
        <div className="col-span-1 md:col-span-2 bg-gray-900/60 backdrop-blur-md rounded p-6 shadow-[0_0_15px_rgba(0,240,255,0.05)] border border-cyan-900/50">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2 uppercase tracking-widest border-b border-cyan-900/50 pb-3">
            <span className="bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded text-xs font-mono">Protocols</span>
            Required Actions
          </h2>
          {data.recommendations && data.recommendations.length > 0 ? (
            <ul className="space-y-4">
              {data.recommendations.map((rec, idx) => (
                <li key={idx} className="flex gap-3 text-cyan-100 items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded bg-cyan-900/50 border border-cyan-500/50 flex items-center justify-center text-cyan-400 font-mono text-xs mt-0.5">
                    0{idx + 1}
                  </div>
                  <p className="font-light text-sm">{rec}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center justify-center h-32 text-green-500/70">
              <ShieldCheck className="h-10 w-10 text-green-500 drop-shadow-[0_0_8px_rgba(0,255,102,0.5)] mb-2" />
              <p className="font-mono text-sm uppercase tracking-widest">No override actions required.</p>
            </div>
          )}
        </div>
      </div>

      {/* Breaches History */}
      <div>
        <h2 className="text-xl font-bold text-white mb-6 uppercase tracking-widest border-l-4 border-cyan-500 pl-3">Detected Intrusions [{data.breachesCount}]</h2>
        
        {data.breaches && data.breaches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.breaches.map((breach, idx) => (
              <div key={idx} className="bg-gray-900/60 p-6 rounded shadow-sm border border-pink-900/30 hover:border-pink-500/50 transition-all shadow-[inset_0_0_15px_rgba(255,0,85,0.02)]">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider">{breach.Name}</h3>
                  <span className="text-xs font-mono bg-pink-950/50 text-pink-400 border border-pink-500/30 px-2 py-1 rounded">
                    {new Date(breach.BreachDate).getFullYear()}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {breach.DataClasses.slice(0, 4).map((dc, i) => (
                    <span key={i} className={`text-xs font-mono px-2 py-1 rounded uppercase ${
                      dc.toLowerCase().includes('password') ? 'bg-pink-950/50 text-pink-400 border border-pink-500/50' : 'bg-gray-950 text-gray-400 border border-gray-700'
                    }`}>
                      {dc}
                    </span>
                  ))}
                  {breach.DataClasses.length > 4 && (
                    <span className="text-xs font-mono px-2 py-1 rounded bg-gray-950 text-gray-400 border border-gray-700">
                      +{breach.DataClasses.length - 4} more
                    </span>
                  )}
                </div>
                <p className="text-gray-400 text-sm line-clamp-3 mb-4 font-light" dangerouslySetInnerHTML={{ __html: breach.Description }} />
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-900/60 p-12 rounded border border-green-900/50 text-center shadow-[inset_0_0_20px_rgba(0,255,102,0.05)]">
            <div className="w-20 h-20 bg-green-950/50 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/30">
              <ShieldCheck className="h-10 w-10 text-green-500 drop-shadow-[0_0_10px_rgba(0,255,102,0.5)]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-widest">Sector Clear</h3>
            <p className="text-green-500/70 max-w-md mx-auto font-mono text-sm uppercase">
              Target vector is uncompromised. Surveillance systems remain active.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
