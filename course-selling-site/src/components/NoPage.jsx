import { useNavigate } from 'react-router-dom';
import { Compass, ArrowLeft, Globe } from 'lucide-react';
import Appbar from './Appbar';

function NoPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-cosmos-950 text-slate-100 flex flex-col relative overflow-hidden">
      <Appbar />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-8 relative z-10 text-center">
        <div className="max-w-md w-full glass-panel rounded-3xl p-8 sm:p-12 border border-white/10 shadow-2xl">
          <div className="w-16 h-16 rounded-3xl bg-unesco-600/20 border border-unesco-400/40 flex items-center justify-center text-teal-400 mx-auto mb-6 shadow-glow-teal">
            <Globe className="w-8 h-8" />
          </div>

          <h1 className="font-display font-extrabold text-6xl text-white mb-2">404</h1>
          <h2 className="text-lg font-bold text-teal-300 uppercase tracking-widest mb-3">
            Navigation Sector Unknown
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed mb-8">
            The requested curriculum protocol does not exist or has been relocated within the Lumina Global registry.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="w-full sm:flex-1 py-3 rounded-xl text-xs font-semibold text-white bg-unesco-600 hover:bg-unesco-500 shadow-glow-unesco flex items-center justify-center gap-1.5 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return Home</span>
            </button>
            <button
              onClick={() => navigate('/user/courses')}
              className="w-full sm:flex-1 py-3 rounded-xl text-xs font-semibold text-teal-300 bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center gap-1.5 transition-all"
            >
              <Compass className="w-4 h-4" />
              <span>Global Catalog</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default NoPage;