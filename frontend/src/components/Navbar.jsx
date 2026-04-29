import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-gray-950/80 backdrop-blur-md border-b border-cyan-900/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <ShieldCheck className="h-8 w-8 text-cyan-400 drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
              <span className="font-bold text-xl tracking-widest text-white uppercase">Secure<span className="text-cyan-400">Cue</span></span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-6">
            <Link to="/scanner" className="text-gray-300 hover:text-cyan-400 font-medium transition-colors uppercase text-sm tracking-wider">
              Scan
            </Link>
            
            {user ? (
              <>
                <Link to="/dashboard" className="flex items-center space-x-1 text-cyan-400 hover:text-cyan-300 font-medium transition-colors uppercase text-sm tracking-wider">
                  <User className="h-4 w-4" />
                  <span>Dashboard</span>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-pink-500 hover:text-pink-400 font-medium transition-colors uppercase text-sm tracking-wider"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-300 hover:text-cyan-400 font-medium transition-colors uppercase text-sm tracking-wider">
                  Log in
                </Link>
                <Link 
                  to="/register" 
                  className="bg-transparent border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-950 hover:shadow-[0_0_15px_rgba(0,240,255,0.6)] px-5 py-2 rounded font-bold transition-all uppercase text-sm tracking-wider"
                >
                  Init System
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
