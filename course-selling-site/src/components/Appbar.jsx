import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Globe, 
  BookOpen, 
  Compass, 
  ShieldCheck, 
  LogOut, 
  Sparkles, 
  Menu, 
  X, 
  PlusCircle 
} from 'lucide-react';
import { 
  authService, 
  getStoredUsername,
  hasValidAdminSession,
  hasValidUserSession 
} from '../services/api';

function Appbar({ isLoggedIn, username }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Reactive session state
  const [sessionState, setSessionState] = useState(() => ({
    isAdmin: hasValidAdminSession(),
    isStudent: hasValidUserSession(),
    user: username || getStoredUsername(),
  }));

  // Sync session state on auth events or route changes
  useEffect(() => {
    const syncAuth = () => {
      setSessionState({
        isAdmin: hasValidAdminSession(),
        isStudent: hasValidUserSession(),
        user: username || getStoredUsername(),
      });
    };

    window.addEventListener('lumina-auth-change', syncAuth);
    window.addEventListener('storage', syncAuth);

    syncAuth();

    return () => {
      window.removeEventListener('lumina-auth-change', syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, [username, location.pathname]);

  const userHasSession = isLoggedIn ?? (sessionState.isAdmin || sessionState.isStudent);
  const isAdmin = sessionState.isAdmin;
  const activeUser = sessionState.user;

  // Unified Secure Logout
  const handleLogout = () => {
    authService.logout();
    setMobileMenuOpen(false);
    navigate('/login', {
      state: {
        alert: 'You have been securely signed out of Lumina Global.',
        alertType: 'info',
      },
    });
  };

  const isActive = (path) => location.pathname === path;

  const navigateTo = (path) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-nav px-4 sm:px-8 py-3 transition-all border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand & UNESCO SDG-4 Tag */}
        <div 
          onClick={() => navigateTo('/')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-unesco-600 via-teal-400 to-unesco-300 flex items-center justify-center shadow-glow-unesco group-hover:scale-105 transition-transform duration-300">
            <Globe className="w-5 h-5 text-slate-950 stroke-[2.5]" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-xl tracking-tight text-white group-hover:text-teal-400 transition-colors">
                Lumina Global
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-unesco-500/20 text-teal-300 border border-teal-500/30">
                <Sparkles className="w-2.5 h-2.5 text-teal-400" /> UNESCO SDG-4
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-400 tracking-wider uppercase font-medium">
                Digital Learning Initiative
              </span>
              {userHasSession && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                  Live Verified
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Center Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 text-sm font-medium">
          <button
            onClick={() => navigateTo('/')}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              isActive('/') 
                ? 'text-white bg-white/10 font-semibold' 
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Mission
          </button>

          <button
            onClick={() => navigateTo('/user/courses')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl transition-all ${
              isActive('/user/courses') 
                ? 'text-teal-300 bg-teal-500/15 border border-teal-500/30 font-semibold shadow-sm' 
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Compass className="w-4 h-4 text-teal-400" />
            Global Catalog
          </button>
          
          {userHasSession && !isAdmin && (
            <button
              onClick={() => navigateTo('/user/purchasedcourses')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl transition-all ${
                isActive('/user/purchasedcourses') 
                  ? 'text-teal-300 bg-teal-500/15 border border-teal-500/30 font-semibold shadow-sm' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <BookOpen className="w-4 h-4 text-unesco-400" />
              My Learning Vault
            </button>
          )}

          {isAdmin && (
            <>
              <button
                onClick={() => navigateTo('/courses')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl transition-all ${
                  isActive('/courses')
                    ? 'text-amber-300 bg-amber-500/15 border border-amber-500/30 font-semibold shadow-sm' 
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                Admin Studio
              </button>
              <button
                onClick={() => navigateTo('/createCourse')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive('/createCourse')
                    ? 'text-white bg-amber-500/20 border border-amber-400' 
                    : 'text-amber-300/80 hover:text-amber-200 hover:bg-white/5'
                }`}
              >
                <PlusCircle className="w-3.5 h-3.5" />
                New Curriculum
              </button>
            </>
          )}
        </nav>

        {/* Right Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {userHasSession ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700/60 shadow-sm">
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                  isAdmin 
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40' 
                    : 'bg-unesco-500/20 text-teal-300 border border-teal-400/40'
                }`}>
                  {isAdmin ? 'A' : 'S'}
                </div>
                <div className="text-left">
                  <p className="text-xs text-white font-semibold max-w-[130px] truncate leading-tight">
                    {activeUser ? activeUser.split('@')[0] : (isAdmin ? 'Admin' : 'Scholar')}
                  </p>
                  <p className="text-[9px] text-teal-400 font-bold tracking-wider uppercase">
                    {isAdmin ? 'Institutional Lead' : 'Global Fellow'}
                  </p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 hover:border-rose-400 transition-all shadow-sm"
                title="Unified Secure Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigateTo('/login')}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/5 transition-all"
              >
                Sign In
              </button>
              <button
                onClick={() => navigateTo('/register')}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-unesco-600 to-teal-500 hover:from-unesco-500 hover:to-teal-400 shadow-glow-unesco hover:shadow-glow-teal transition-all duration-300"
              >
                Join Initiative
              </button>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="md:hidden flex items-center gap-2">
          {userHasSession && (
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block mr-1" />
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl glass-panel text-slate-200 hover:text-white hover:bg-white/10"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-teal-300" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Responsive Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-2 pb-2 animate-fade-in">
          <button
            onClick={() => navigateTo('/')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
              isActive('/') ? 'bg-white/10 text-white font-semibold' : 'text-slate-300'
            }`}
          >
            Mission Overview
          </button>

          <button
            onClick={() => navigateTo('/user/courses')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
              isActive('/user/courses') ? 'bg-teal-500/15 text-teal-300 font-semibold' : 'text-slate-300'
            }`}
          >
            <Compass className="w-4 h-4 text-teal-400" />
            Global Catalog
          </button>

          {userHasSession && !isAdmin && (
            <button
              onClick={() => navigateTo('/user/purchasedcourses')}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
                isActive('/user/purchasedcourses') ? 'bg-teal-500/15 text-teal-300 font-semibold' : 'text-slate-300'
              }`}
            >
              <BookOpen className="w-4 h-4 text-unesco-400" />
              My Learning Vault
            </button>
          )}

          {isAdmin && (
            <>
              <button
                onClick={() => navigateTo('/courses')}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
                  isActive('/courses') ? 'bg-amber-500/15 text-amber-300 font-semibold' : 'text-slate-300'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                Admin Studio
              </button>
              <button
                onClick={() => navigateTo('/createCourse')}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
                  isActive('/createCourse') ? 'bg-amber-500/15 text-amber-300 font-semibold' : 'text-slate-300'
                }`}
              >
                <PlusCircle className="w-4 h-4 text-amber-400" />
                Create Curriculum
              </button>
            </>
          )}

          {userHasSession ? (
            <div className="pt-2 border-t border-white/10 mt-2 flex flex-col gap-2">
              <div className="px-4 py-2.5 rounded-xl bg-slate-900/60 border border-slate-700/60 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-white">{activeUser}</p>
                  <p className="text-[10px] text-teal-400 font-bold uppercase">
                    {isAdmin ? 'Institutional Lead' : 'Global Fellow'}
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-300 bg-rose-500/20 hover:bg-rose-500/30 flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 mt-2">
              <button
                onClick={() => navigateTo('/login')}
                className="py-2.5 text-center rounded-xl text-xs font-semibold text-slate-200 glass-panel"
              >
                Sign In
              </button>
              <button
                onClick={() => navigateTo('/register')}
                className="py-2.5 text-center rounded-xl text-xs font-semibold text-white bg-unesco-600"
              >
                Join Initiative
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export default Appbar;