import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  Loader2, 
  Check, 
  Clock, 
  Award 
} from 'lucide-react';
import { courseService } from '../../services/api';

const Course = ({ id, title, description, price, imgLink, isPurchased, onEnrollSuccess }) => {
  const navigate = useNavigate();
  const [bought, setBought] = useState(false);
  const [buying, setBuying] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const isEnrolled = isPurchased || bought;

  const handleBuy = async () => {
    setBuying(true);
    setToastMessage(null);
    try {
      await courseService.purchaseCourse(id);
      setBought(true);
      setToastMessage({ type: 'success', text: 'Grant allocated! Enrolled in cohort.' });
      onEnrollSuccess?.(id);
    } catch (err) {
      if (err.response?.status === 400 || err.response?.data?.message?.toLowerCase().includes('already')) {
        setBought(true);
        setToastMessage({ type: 'info', text: 'You are already enrolled in this curriculum.' });
      } else {
        setToastMessage({ type: 'error', text: err.response?.data?.message || 'Enrollment transaction failed.' });
      }
    } finally {
      setBuying(false);
      setTimeout(() => {
        setToastMessage(null);
      }, 3500);
    }
  };

  return (
    <div className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col justify-between group relative border border-white/10 shadow-lg">
      <div>
        {/* Banner with Ambient Glass Badge */}
        <div className="relative h-52 w-full overflow-hidden bg-slate-900">
          <img
            src={imgLink || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
          
          <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 text-[10px] font-semibold text-teal-300 uppercase tracking-wide">
            <Sparkles className="w-2.5 h-2.5 text-teal-400" />
            <span>SDG-4 Subsidized</span>
          </div>

          <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-unesco-600/90 backdrop-blur-md text-xs font-extrabold text-white shadow-md">
            ₹ {price}
          </div>

          {isEnrolled && (
            <div className="absolute top-3 right-3">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/80 backdrop-blur-md text-[10px] font-bold text-slate-950 uppercase tracking-wide flex items-center gap-1">
                <Check className="w-3 h-3 stroke-[3]" /> Active Fellow
              </span>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6">
          <div className="flex items-center gap-3 text-[11px] text-slate-400 mb-2">
            <span className="flex items-center gap-1 text-teal-300 font-medium">
              <Clock className="w-3 h-3 text-teal-400" /> 12 Weeks
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Award className="w-3 h-3 text-unesco-400" /> UNESCO Certified
            </span>
          </div>

          <h3 className="font-display font-bold text-lg text-white mb-2 line-clamp-1 group-hover:text-teal-300 transition-colors">
            {title}
          </h3>
          <p className="text-slate-300 text-xs line-clamp-2 leading-relaxed mb-4 font-light">
            {description}
          </p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-6 pt-0 border-t border-white/5">
        {toastMessage && (
          <div className={`mb-3 p-2.5 rounded-xl text-xs font-medium text-center animate-fade-in ${
            toastMessage.type === 'success' 
              ? 'bg-teal-500/10 text-teal-300 border border-teal-500/30' 
              : toastMessage.type === 'info'
              ? 'bg-unesco-500/10 text-unesco-300 border border-unesco-500/30'
              : 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
          }`}>
            {toastMessage.text}
          </div>
        )}

        {isEnrolled ? (
          <button
            onClick={() => navigate(`/user/courses/${id}`)}
            className="w-full py-3 rounded-xl text-xs font-semibold text-teal-300 bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/30 flex items-center justify-center gap-2 transition-all shadow-sm"
          >
            <BookOpen className="w-4 h-4 text-teal-400" />
            <span>Enrolled • Go to Courses</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <button
            onClick={handleBuy}
            disabled={buying}
            className="w-full py-3 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-unesco-600 to-teal-500 hover:from-unesco-500 hover:to-teal-400 shadow-glow-unesco hover:shadow-glow-teal flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {buying ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Confirming Grant...</span>
              </>
            ) : (
              <>
                <span>Buy Now • Claim Grant</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default Course;