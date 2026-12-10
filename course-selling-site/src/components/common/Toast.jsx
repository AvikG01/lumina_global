import { useEffect } from 'react';
import { 
  CheckCircle2, 
  AlertCircle, 
  AlertTriangle, 
  Info, 
  X 
} from 'lucide-react';

/**
 * Toast Notification Component
 * Renders glassmorphic toast alerts with auto-dismiss.
 */
export function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const typeConfig = {
    success: {
      border: 'border-teal-500/40',
      bg: 'bg-slate-900/90 backdrop-blur-xl',
      icon: <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />,
      titleColor: 'text-teal-300',
    },
    error: {
      border: 'border-rose-500/40',
      bg: 'bg-slate-900/90 backdrop-blur-xl',
      icon: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />,
      titleColor: 'text-rose-300',
    },
    warning: {
      border: 'border-amber-500/40',
      bg: 'bg-slate-900/90 backdrop-blur-xl',
      icon: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />,
      titleColor: 'text-amber-300',
    },
    info: {
      border: 'border-unesco-400/40',
      bg: 'bg-slate-900/90 backdrop-blur-xl',
      icon: <Info className="w-5 h-5 text-unesco-400 shrink-0 mt-0.5" />,
      titleColor: 'text-unesco-300',
    },
  };

  const config = typeConfig[toast.type] || typeConfig.info;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full animate-fade-in shadow-2xl">
      <div className={`p-4 rounded-2xl border ${config.border} ${config.bg} flex items-start gap-3 shadow-glow-unesco`}>
        {config.icon}
        <div className="flex-1 pr-2">
          {toast.title && (
            <h4 className={`text-xs font-bold uppercase tracking-wider ${config.titleColor} mb-0.5`}>
              {toast.title}
            </h4>
          )}
          <p className="text-xs text-slate-200 font-medium leading-relaxed">
            {toast.message}
          </p>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          aria-label="Dismiss toast"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default Toast;
