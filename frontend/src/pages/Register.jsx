import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Mail, Lock, Loader2 } from 'lucide-react';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    
    setLoading(true);

    const result = await register(email, password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-gray-900/60 backdrop-blur-md p-10 rounded shadow-[0_0_25px_rgba(0,240,255,0.05)] border border-cyan-900/50">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-cyan-900/30 p-3 rounded border border-cyan-500/30">
              <ShieldCheck className="h-8 w-8 text-cyan-400 drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
            </div>
          </div>
          <h2 className="text-3xl font-black text-white uppercase tracking-widest">Initialize Node</h2>
          <p className="mt-2 text-sm text-cyan-500/70 font-mono uppercase tracking-wider">
            Establish secure connection
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-pink-900/30 text-pink-500 p-3 rounded text-sm text-center border border-pink-500/50 font-mono tracking-widest uppercase">
              {error}
            </div>
          )}
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono tracking-widest text-cyan-400 mb-1 uppercase">Email Vector</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-cyan-600" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-cyan-900 focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 bg-gray-950/80 text-cyan-50 rounded transition-all font-mono"
                  placeholder="USER@NODE.NET"
                />
              </div>
              <p className="mt-1 text-xs text-gray-500 font-mono uppercase">Data is hashed (SHA-256) before transmission.</p>
            </div>
            
            <div>
              <label className="block text-xs font-mono tracking-widest text-cyan-400 mb-1 uppercase">Passkey</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-cyan-600" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-cyan-900 focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 bg-gray-950/80 text-cyan-50 rounded transition-all font-mono"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded text-gray-950 bg-cyan-500 hover:bg-cyan-400 focus:outline-none transition-all uppercase tracking-widest shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(0,240,255,0.7)]"
          >
            {loading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Create Account'}
          </button>
        </form>
        
        <div className="text-center mt-6 border-t border-cyan-900/30 pt-6">
          <p className="text-xs text-gray-400 font-mono uppercase tracking-wider">
            Already registered?{' '}
            <Link to="/login" className="font-bold text-cyan-400 hover:text-cyan-300 drop-shadow-[0_0_5px_rgba(0,240,255,0.5)]">
              Authenticate
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
