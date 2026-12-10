import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  BookOpen, 
  Sparkles, 
  ChevronDown, 
  CheckCircle2, 
  Loader2, 
  Play, 
  Pause, 
  Maximize2, 
  Download, 
  Check, 
  Circle 
} from 'lucide-react';
import Appbar from '../Appbar';
import Bottombar from '../Bottombar';
import ProgressRing from './ProgressRing';
import Toast from '../common/Toast';
import { courseService } from '../../services/api';

const EachCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedWeek, setExpandedWeek] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [theaterMode, setTheaterMode] = useState(false);
  const [activeTab, setActiveTab] = useState('syllabus'); // 'syllabus', 'notes', 'resources'
  const [toast, setToast] = useState(null);

  // Persistent user completion tracking
  const [completedWeeks, setCompletedWeeks] = useState(() => {
    try {
      const raw = localStorage.getItem(`course_progress_${id}`);
      return raw ? JSON.parse(raw) : [1, 2]; // Defaults to weeks 1 & 2 completed for demonstration
    } catch {
      return [1, 2];
    }
  });

  const courseJson = [
    {
      week: 1,
      title: "Foundations & International Orientation",
      description: "Kick off with an orientation to the international curriculum structure, global peer collaboration protocols, and syllabus expectations. Connect with instructors and your fellow cohort scholars across borders.",
      deliverable: "Squad Charter & Development Workspace Setup"
    },
    {
      week: 2,
      title: "Core Theoretical Architectures",
      description: "Dive deep into core fundamentals, mathematical/computational models, and historical context forming the bedrock of modern technical problem solving. Build a rock-solid mental framework.",
      deliverable: "Algorithmic Complexity & Architecture Analysis"
    },
    {
      week: 3,
      title: "Practical Laboratory: Applied Workflows",
      description: "Put theory into immediate practice through hands-on lab sessions using real-world open datasets. Build collaborative problem-solving competencies in multi-disciplinary teams.",
      deliverable: "Interactive Data Processing Pipeline Lab"
    },
    {
      week: 4,
      title: "Industry Guest Colloquium",
      description: "Engage with UNESCO visiting industry experts who share case studies of high-impact real-world deployments. Gain critical perspectives on practical trade-offs and career pathways.",
      deliverable: "Case Study Review & Executive Summary"
    },
    {
      week: 5,
      title: "Global Cohort Project Kickoff",
      description: "Form international project squads and establish project scopes aligned with sustainable development targets. Establish Agile sprints, deliverables, and team charters.",
      deliverable: "Project Proposal & Architectural Blueprint"
    },
    {
      week: 6,
      title: "Mid-Term Technical Dossier Assessment",
      description: "Comprehensive mid-term evaluation covering competencies achieved in Weeks 1-5. Identify areas for acceleration with direct guidance from faculty mentors.",
      deliverable: "Mid-Term Examination & Code Review"
    },
    {
      week: 7,
      title: "Advanced Specialization & Edge Cases",
      description: "Explore cutting-edge industry trends, advanced algorithmic optimizations, and real-life case studies challenging analytical thinking and innovative solution design.",
      deliverable: "High-Concurrency Benchmarking Lab"
    },
    {
      week: 8,
      title: "Squad Project Milestone Review",
      description: "Present your group's architectural progress to peers and faculty mentors. Receive constructive feedback to refine methodologies ahead of final deployment.",
      deliverable: "Alpha Release & Milestone Demo"
    },
    {
      week: 9,
      title: "Applied Masterclass & Skill Immersion",
      description: "Dedicated practical workshop with simulations, live coding katas, and specialized workflows directly applicable in professional environments.",
      deliverable: "Security Audit & Integration Testing Suite"
    },
    {
      week: 10,
      title: "System Implementation & Stress Testing",
      description: "Finalize production implementation of your project with automated testing, CI/CD validation, and rigorous edge case verification.",
      deliverable: "Release Candidate & Load Test Verification"
    },
    {
      week: 11,
      title: "Final Capstone Presentation",
      description: "Demonstrate your squad's completed capstone project to the international examination panel. Showcase technical execution, social impact, and strategic architecture.",
      deliverable: "Final Technical Defense & Demonstration"
    },
    {
      week: 12,
      title: "Graduation & UNESCO Fellowship Credentialing",
      description: "Reflect on your transformative learning journey, resolve outstanding faculty questions, and receive your verified immutable UNESCO SDG-4 completion credential.",
      deliverable: "Fellowship Portfolio & Open Badge Issuance"
    }
  ];

  const fetchCourseData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await courseService.getUserCourseById(id);
      setCourse(res.data);
    } catch (err) {
      console.error("Failed to load course details:", err);
      setToast({
        type: 'error',
        title: 'Module Retrieval Failed',
        message: 'Could not fetch course syllabus details from the registry.',
      });
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    fetchCourseData();
  }, [fetchCourseData]);

  const toggleWeekCompletion = (weekNum) => {
    let updated;
    const isNowDone = !completedWeeks.includes(weekNum);
    if (completedWeeks.includes(weekNum)) {
      updated = completedWeeks.filter(w => w !== weekNum);
    } else {
      updated = [...completedWeeks, weekNum];
    }
    setCompletedWeeks(updated);
    try {
      localStorage.setItem(`course_progress_${id}`, JSON.stringify(updated));
    } catch {
      // ignore
    }

    if (isNowDone) {
      setToast({
        type: 'success',
        title: `Week ${weekNum} Completed`,
        message: 'Module sprint recorded. Progress recalculating dynamically.',
      });
    }
  };

  const handleDownloadPdf = () => {
    setToast({
      type: 'info',
      title: 'Dossier Transfer Initiated',
      message: 'Generating official UNESCO SDG-4 accredited curriculum syllabus PDF...',
    });
  };

  const progressPercentage = Math.round((completedWeeks.length / 12) * 100);

  return (
    <div className="min-h-screen bg-cosmos-950 text-slate-100 flex flex-col relative overflow-hidden">
      <Appbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        
        {/* Navigation Breadcrumb & Overall Progress Bar */}
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
          <button
            onClick={() => navigate('/user/purchasedcourses')}
            className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to My Learning Vault
          </button>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-white">Curriculum Velocity</p>
              <p className="text-[11px] text-teal-400">{completedWeeks.length} of 12 Weeks Completed</p>
            </div>
            <ProgressRing progress={progressPercentage} size={50} strokeWidth={4} />
          </div>
        </div>

        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 text-teal-400 animate-spin" />
            <p className="text-xs text-slate-400">Loading interactive syllabus...</p>
          </div>
        ) : !course ? (
          <div className="glass-panel rounded-3xl p-12 text-center max-w-lg mx-auto">
            <BookOpen className="w-12 h-12 text-slate-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-2 font-display">Curriculum Not Found</h3>
            <p className="text-xs text-slate-400 mb-6">
              The requested course module could not be retrieved from the repository.
            </p>
            <button
              onClick={() => navigate('/user/courses')}
              className="px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-unesco-600 hover:bg-unesco-500"
            >
              Browse Global Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Interactive Lecture Theater & Course Dossier */}
            <div className={`transition-all duration-300 ${theaterMode ? 'lg:col-span-12' : 'lg:col-span-5'}`}>
              
              {/* Simulated Lecture Video Player Theater */}
              <div className="glass-panel rounded-3xl overflow-hidden border border-white/10 mb-6 shadow-2xl relative group">
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-950 flex items-center justify-center">
                  <img
                    src={course.imageLink || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
                    alt={course.title}
                    className="w-full h-full object-cover opacity-40 blur-[1px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* Play Button Overlay */}
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-16 h-16 rounded-full bg-gradient-to-tr from-unesco-600 to-teal-400 flex items-center justify-center text-slate-950 shadow-glow-teal hover:scale-110 transition-transform duration-300 relative z-10"
                    aria-label="Play Lecture Video"
                  >
                    {isPlaying ? <Pause className="w-7 h-7 fill-slate-950" /> : <Play className="w-7 h-7 fill-slate-950 ml-1" />}
                  </button>

                  {/* Video Control Bar */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white z-10">
                    <span className="font-mono text-[11px] text-teal-300">
                      Module {expandedWeek || 1}: Lecture Video
                    </span>
                    <button
                      onClick={() => setTheaterMode(!theaterMode)}
                      className="p-1.5 rounded-lg bg-black/50 hover:bg-black/80 text-slate-300 hover:text-white transition-colors"
                      title="Toggle Theater Mode"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider font-bold text-teal-400 mb-2">
                    <Sparkles className="w-3 h-3" /> UNESCO Digital Learning Curriculum
                  </div>
                  <h1 className="font-display font-bold text-xl sm:text-2xl text-white mb-3">
                    {course.title}
                  </h1>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                    {course.description}
                  </p>

                  {/* Tabs */}
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-4 text-xs font-semibold">
                    <button
                      onClick={() => setActiveTab('syllabus')}
                      className={`pb-1 transition-colors ${activeTab === 'syllabus' ? 'text-teal-400 border-b-2 border-teal-400' : 'text-slate-400 hover:text-white'}`}
                    >
                      Competencies
                    </button>
                    <button
                      onClick={() => setActiveTab('notes')}
                      className={`pb-1 transition-colors ${activeTab === 'notes' ? 'text-teal-400 border-b-2 border-teal-400' : 'text-slate-400 hover:text-white'}`}
                    >
                      Faculty Notes
                    </button>
                    <button
                      onClick={() => setActiveTab('resources')}
                      className={`pb-1 transition-colors ${activeTab === 'resources' ? 'text-teal-400 border-b-2 border-teal-400' : 'text-slate-400 hover:text-white'}`}
                    >
                      Dossier PDF
                    </button>
                  </div>

                  {activeTab === 'syllabus' && (
                    <div className="space-y-2 text-xs text-slate-300 animate-fade-in">
                      <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                        <span className="text-slate-400">Total Program Duration</span>
                        <span className="font-semibold text-white">12 Academic Sprints</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                        <span className="text-slate-400">Accreditation Level</span>
                        <span className="font-semibold text-teal-300">UNESCO SDG-4 Verified</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                        <span className="text-slate-400">Fellowship Badge</span>
                        <span className="font-semibold text-emerald-400">Open Badges 3.0 Compatible</span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'notes' && (
                    <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 leading-relaxed animate-fade-in">
                      Scholars are advised to review the theoretical fundamentals in the weekly reading modules before launching hands-on laboratory containers. Connect on the global discussion matrix for squad code reviews.
                    </div>
                  )}

                  {activeTab === 'resources' && (
                    <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between animate-fade-in">
                      <div>
                        <p className="text-xs font-bold text-white">Comprehensive Curriculum Dossier</p>
                        <p className="text-[10px] text-slate-400">PDF • 4.2 MB • Official UNESCO Format</p>
                      </div>
                      <button 
                        onClick={handleDownloadPdf}
                        className="p-2 rounded-lg bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 transition-colors"
                        title="Download Dossier"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                </div>
              </div>

            </div>

            {/* Right Column: 12-Week Interactive Accordion Syllabus */}
            <div className={`space-y-4 ${theaterMode ? 'lg:col-span-12' : 'lg:col-span-7'}`}>
              <div className="mb-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-teal-400 mb-1">
                  <BookOpen className="w-4 h-4" /> Interactive Syllabus Explorer
                </div>
                <h2 className="text-2xl font-bold text-white font-display">
                  12-Week Master Curriculum
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Toggle completed weeks to dynamically record your progress and advance toward your UNESCO credential.
                </p>
              </div>

              {courseJson.map((item) => {
                const isOpen = expandedWeek === item.week;
                const isCompleted = completedWeeks.includes(item.week);

                return (
                  <div
                    key={item.week}
                    className={`glass-panel rounded-2xl overflow-hidden border transition-all duration-300 ${
                      isOpen ? 'border-teal-500/40 bg-slate-900/80 shadow-lg' : 'border-white/5 hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between p-4 sm:p-5">
                      <button
                        onClick={() => setExpandedWeek(isOpen ? null : item.week)}
                        className="flex-1 text-left flex items-center gap-3.5 pr-2"
                      >
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold font-display transition-colors ${
                          isCompleted
                            ? 'bg-emerald-500 text-slate-950 font-extrabold shadow-sm'
                            : isOpen
                            ? 'bg-gradient-to-tr from-unesco-600 to-teal-400 text-white'
                            : 'bg-white/5 text-slate-300'
                        }`}>
                          {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : `W${item.week}`}
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-teal-400 font-semibold uppercase tracking-wider">
                              Week {item.week}
                            </span>
                            {isCompleted && (
                              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 uppercase">
                                Completed
                              </span>
                            )}
                          </div>
                          <h4 className="text-sm sm:text-base font-bold text-white leading-tight">
                            {item.title}
                          </h4>
                        </div>
                      </button>

                      {/* Interactive Completion Toggle Checkbox */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => toggleWeekCompletion(item.week)}
                          className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                            isCompleted
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25'
                              : 'bg-white/5 text-slate-400 border border-white/10 hover:text-white hover:bg-white/10'
                          }`}
                          title={isCompleted ? "Mark week as incomplete" : "Mark week as completed"}
                        >
                          {isCompleted ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              <span className="hidden sm:inline">Done</span>
                            </>
                          ) : (
                            <>
                              <Circle className="w-4 h-4 text-slate-400" />
                              <span className="hidden sm:inline">Mark Done</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => setExpandedWeek(isOpen ? null : item.week)}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-teal-300' : ''
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-0 border-t border-white/5 animate-fade-in">
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light mt-4">
                          {item.description}
                        </p>
                        
                        <div className="mt-4 p-3 rounded-xl bg-slate-950/60 border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                          <span className="text-slate-400">
                            Deliverable: <strong className="text-teal-300">{item.deliverable}</strong>
                          </span>
                          <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                            Estimated: 6-8 hrs
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        )}

      </main>

      <Toast toast={toast} onClose={() => setToast(null)} />
      <Bottombar />
    </div>
  );
};

export default EachCourse;