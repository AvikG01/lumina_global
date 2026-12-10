import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  ArrowRight, 
  Compass, 
  Award, 
  GraduationCap, 
  Clock, 
  TrendingUp 
} from 'lucide-react';
import Appbar from '../Appbar';
import Bottombar from '../Bottombar';
import ProgressRing from './ProgressRing';
import { MetricCardSkeleton, CourseCardSkeleton } from '../common/Skeletons';
import Toast from '../common/Toast';
import { courseService } from '../../services/api';

const ShowCourse = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPurchased();
  }, []);

  const fetchPurchased = async () => {
    setLoading(true);
    try {
      const res = await courseService.getPurchasedCourses();
      setCourses(res.data.purchasedCourses || []);
    } catch (err) {
      console.error("Failed to load purchased courses:", err);
      setToast({
        type: 'error',
        title: 'Vault Synchronization Error',
        message: 'Could not load your enrolled courses from the server.',
      });
    } finally {
      setLoading(false);
    }
  };

  // Helper to read stored progress per course from localStorage
  const getCourseProgress = (courseId) => {
    try {
      const key = `course_progress_${courseId}`;
      const raw = localStorage.getItem(key);
      if (raw) {
        const completedWeeks = JSON.parse(raw);
        return Math.round((completedWeeks.length / 12) * 100);
      }
    } catch {
      // ignore
    }
    return 25; // Default starter progress for newly claimed grants
  };

  return (
    <div className="min-h-screen bg-cosmos-950 text-slate-100 flex flex-col relative overflow-hidden">
      <Appbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        
        {/* Scholar Command Center Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800/80 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-2">
              <GraduationCap className="w-3.5 h-3.5" /> Scholar Command Center
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              My Learning Vault
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Active fellowship dossiers, weekly laboratory sprints, and verifiable completion progress.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/user/courses')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-unesco-600 to-teal-500 hover:from-unesco-500 hover:to-teal-400 shadow-glow-unesco hover:shadow-glow-teal transition-all duration-300"
            >
              <Compass className="w-4 h-4" />
              <span>Explore More Curricula</span>
            </button>
          </div>
        </div>

        {/* Scholar Progress Metric Cards */}
        {loading ? (
          <div className="mb-10">
            <MetricCardSkeleton count={4} />
          </div>
        ) : courses.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <div className="glass-panel rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Enrolled Curricula</span>
                <BookOpen className="w-4 h-4 text-teal-400" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                {courses.length}
              </p>
              <p className="text-[10px] text-teal-300 mt-1 uppercase font-semibold">
                Active Fellowships
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Curriculum Hours</span>
                <Clock className="w-4 h-4 text-unesco-400" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                {courses.length * 72} hrs
              </p>
              <p className="text-[10px] text-slate-400 mt-1 uppercase font-semibold">
                Accredited Hours
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Milestone Sprints</span>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                {courses.length * 12} Weeks
              </p>
              <p className="text-[10px] text-emerald-400 mt-1 uppercase font-semibold">
                Modular Sprints
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>SDG-4 Protocol</span>
                <Award className="w-4 h-4 text-amber-400" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-teal-300 font-display">
                Verified
              </p>
              <p className="text-[10px] text-slate-400 mt-1 uppercase font-semibold">
                Open Badge Ready
              </p>
            </div>
          </div>
        ) : null}

        {/* Vault Grid */}
        {loading ? (
          <CourseCardSkeleton count={3} />
        ) : courses.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center max-w-lg mx-auto">
            <BookOpen className="w-12 h-12 text-slate-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 font-display">No Enrolled Initiatives Yet</h3>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              You have not claimed any subsidized course grants yet. Browse the open UNESCO catalog to start your learning journey.
            </p>
            <button
              onClick={() => navigate('/user/courses')}
              className="px-6 py-3 rounded-xl text-xs font-semibold text-white bg-unesco-600 hover:bg-unesco-500 shadow-glow-unesco transition-all"
            >
              Discover Courses in Global Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => {
              const progressPct = getCourseProgress(course._id);
              const currentWeek = Math.max(1, Math.ceil((progressPct / 100) * 12));

              return (
                <div
                  key={course._id}
                  className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col justify-between group border border-white/10 shadow-lg"
                >
                  <div>
                    {/* Card Thumbnail with Progress Ring Overlay */}
                    <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                      <img
                        src={course.imageLink || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                      
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-teal-500/85 backdrop-blur-md text-[10px] font-bold text-slate-950 uppercase tracking-wide">
                        Active Scholar
                      </div>

                      {/* Embedded Circular Progress Ring */}
                      <div className="absolute bottom-3 right-3 p-1.5 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/10 shadow-md">
                        <ProgressRing progress={progressPct} size={54} strokeWidth={4} />
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                        <span className="text-teal-300 font-semibold uppercase tracking-wider">
                          Sprint: Week {currentWeek} of 12
                        </span>
                        <span className="text-slate-500">
                          {progressPct}% Done
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg text-white mb-2 line-clamp-1 group-hover:text-teal-300 transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-slate-300 text-xs line-clamp-2 leading-relaxed mb-4 font-light">
                        {course.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 border-t border-white/5">
                    <button
                      onClick={() => navigate(`/user/courses/${course._id}`)}
                      className="w-full py-3 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-unesco-600 to-teal-500 hover:from-unesco-500 hover:to-teal-400 shadow-glow-unesco hover:shadow-glow-teal flex items-center justify-center gap-2 transition-all"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Resume Interactive Module</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </main>

      <Toast toast={toast} onClose={() => setToast(null)} />
      <Bottombar />
    </div>
  );
};

export default ShowCourse;