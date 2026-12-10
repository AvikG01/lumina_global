import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Globe, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  Award, 
  Compass, 
  TrendingUp, 
  Zap, 
  Code, 
  Cpu, 
  Layout, 
  ChevronRight,
  GraduationCap
} from 'lucide-react';
import Appbar from './Appbar';
import Bottombar from './Bottombar';

function Landing() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('radar'); // 'radar', 'curriculum', 'equity'

  return (
    <div className="min-h-screen bg-cosmos-950 text-slate-100 flex flex-col relative overflow-hidden">
      <Appbar />

      {/* Hero Section: Modern Dashboard Preview Layout (No Video) */}
      <section className="relative pt-12 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Ambient Cosmic Radial Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-unesco-600/15 via-teal-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="text-center max-w-4xl mx-auto mb-16 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-teal-500/30 text-teal-300 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6 shadow-glow-teal animate-fade-in">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span>UNESCO SDG-4 • Inclusive Digital Education Initiative</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] text-white mb-6">
            The Next-Generation{' '}
            <span className="bg-gradient-to-r from-unesco-400 via-teal-300 to-white bg-clip-text text-transparent">
              Global Education Platform
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-light mb-8">
            Democratizing university-grade software engineering, AI architecture, and creative leadership through subsidized, accredited 12-week open curricula.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/user/courses')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-unesco-600 to-teal-500 hover:from-unesco-500 hover:to-teal-400 shadow-glow-unesco hover:shadow-glow-teal transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Global Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate('/register')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-slate-200 glass-panel hover:bg-slate-800/80 hover:text-white border border-slate-700/80 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span>Apply for Fellowship</span>
            </button>
          </div>
        </div>

        {/* Futuristic Interactive Dashboard Preview Hologram */}
        <div className="relative max-w-5xl mx-auto z-10">
          <div className="glass-panel rounded-3xl p-4 sm:p-6 border border-white/10 shadow-2xl overflow-hidden relative">
            
            {/* Window Command Bar */}
            <div className="flex flex-wrap items-center justify-between pb-4 border-b border-white/10 gap-3 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-xs text-slate-400 ml-2 font-mono hidden sm:inline">
                  lumina://telemetry.unesco-sdg4.org
                </span>
              </div>

              {/* Hologram Switcher Tabs */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950/80 border border-white/5 text-xs">
                <button
                  onClick={() => setActiveTab('radar')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                    activeTab === 'radar'
                      ? 'bg-unesco-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Scholar Radar
                </button>
                <button
                  onClick={() => setActiveTab('curriculum')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                    activeTab === 'curriculum'
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Curriculum Engine
                </button>
                <button
                  onClick={() => setActiveTab('equity')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                    activeTab === 'equity'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Grant Subsidies
                </button>
              </div>
            </div>

            {/* Dashboard Visual States */}
            {activeTab === 'radar' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
                {/* Metric 1 */}
                <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span>Cross-Border Reach</span>
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                  </div>
                  <p className="text-3xl font-extrabold text-white font-display">142 Nations</p>
                  <p className="text-[11px] text-teal-400 mt-2 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                    +28.4% enrollment velocity this quarter
                  </p>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
                    <div className="bg-gradient-to-r from-unesco-500 to-teal-400 h-full w-[82%]" />
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span>Verified Accreditation</span>
                    <Award className="w-4 h-4 text-unesco-400" />
                  </div>
                  <p className="text-3xl font-extrabold text-white font-display">98.4% Pass Rate</p>
                  <p className="text-[11px] text-slate-400 mt-2">
                    UNESCO Open Badges 3.0 Standard
                  </p>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
                    <div className="bg-gradient-to-r from-teal-400 to-emerald-400 h-full w-[98%]" />
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span>Direct Grant Pool</span>
                    <Zap className="w-4 h-4 text-amber-400" />
                  </div>
                  <p className="text-3xl font-extrabold text-white font-display">100% Subsidized</p>
                  <p className="text-[11px] text-emerald-400 mt-2">
                    Zero student brokerage or hidden tuition
                  </p>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
                    <div className="bg-gradient-to-r from-amber-400 to-teal-400 h-full w-[100%]" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'curriculum' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
                <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-start gap-3">
                  <Code className="w-6 h-6 text-teal-400 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Full Stack Engineering</h4>
                    <p className="text-xs text-slate-400 mt-1">12-Week MERN, Distributed Cloud & APIs</p>
                    <span className="inline-block mt-3 px-2 py-0.5 rounded text-[10px] font-semibold bg-teal-500/20 text-teal-300">
                      Active Cohort
                    </span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-start gap-3">
                  <Cpu className="w-6 h-6 text-unesco-400 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Ethical AI Systems</h4>
                    <p className="text-xs text-slate-400 mt-1">Neural Models, Data Equity & LLMs</p>
                    <span className="inline-block mt-3 px-2 py-0.5 rounded text-[10px] font-semibold bg-unesco-500/20 text-unesco-300">
                      Open Access
                    </span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-start gap-3">
                  <Layout className="w-6 h-6 text-indigo-400 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Design Systems (MUI/Figma)</h4>
                    <p className="text-xs text-slate-400 mt-1">Inclusive UI/UX, Spatial Interfaces</p>
                    <span className="inline-block mt-3 px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/20 text-indigo-300">
                      Active Cohort
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'equity' && (
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 animate-fade-in text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h4 className="text-lg font-bold text-white font-display">
                    Democratized Educational Equity Model
                  </h4>
                  <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
                    Under the UNESCO Digital Learning Initiative, all course tuition is automatically matched by institutional endowment grants. Every eligible fellow pays ₹0 in fees with valid registration.
                  </p>
                </div>
                <button
                  onClick={() => navigate('/register')}
                  className="px-6 py-3 rounded-xl text-xs font-semibold text-white bg-unesco-600 hover:bg-unesco-500 shadow-glow-unesco whitespace-nowrap"
                >
                  Verify Grant Eligibility
                </button>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Impact Metrics Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative z-10 border-t border-slate-800/80">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-panel rounded-2xl p-6 text-center">
            <Globe className="w-8 h-8 text-teal-400 mx-auto mb-3" />
            <h3 className="text-3xl font-extrabold text-white font-display">142+</h3>
            <p className="text-xs text-slate-400 uppercase tracking-wider mt-1">Sovereign Nations</p>
          </div>

          <div className="glass-panel rounded-2xl p-6 text-center">
            <Award className="w-8 h-8 text-unesco-400 mx-auto mb-3" />
            <h3 className="text-3xl font-extrabold text-white font-display">25,000+</h3>
            <p className="text-xs text-slate-400 uppercase tracking-wider mt-1">Certified Fellows</p>
          </div>

          <div className="glass-panel rounded-2xl p-6 text-center">
            <Sparkles className="w-8 h-8 text-amber-400 mx-auto mb-3" />
            <h3 className="text-3xl font-extrabold text-white font-display">100%</h3>
            <p className="text-xs text-slate-400 uppercase tracking-wider mt-1">Subsidized Grants</p>
          </div>

          <div className="glass-panel rounded-2xl p-6 text-center">
            <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
            <h3 className="text-3xl font-extrabold text-white font-display">SDG-4</h3>
            <p className="text-xs text-slate-400 uppercase tracking-wider mt-1">Global Target Aligned</p>
          </div>
        </div>
      </section>

      {/* User Journey Call-To-Action Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-display font-bold text-white">
            Choose Your Pathway to Growth
          </h2>
          <p className="text-sm text-slate-400 mt-2">
            Whether you are a scholar advancing your digital career or an institutional educator publishing new curricula, Lumina Global provides tailored entry portals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Global Fellow */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 mb-6">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 font-display">
                Global Fellow / Scholar
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Enroll in full-stack, AI, and cloud bootcamps with self-paced 12-week interactive laboratory assignments and UNESCO badges.
              </p>
            </div>
            <button
              onClick={() => navigate('/register')}
              className="w-full py-3 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-unesco-600 to-teal-500 hover:from-unesco-500 hover:to-teal-400 shadow-glow-unesco flex items-center justify-center gap-1.5 transition-all"
            >
              <span>Enroll as Fellow</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Open Explorer */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-unesco-500/20 border border-unesco-500/30 flex items-center justify-center text-unesco-400 mb-6">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 font-display">
                Open Course Catalog
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Explore our full catalog of university-caliber software engineering and AI syllabi with transparent peer-reviewed metrics.
              </p>
            </div>
            <button
              onClick={() => navigate('/user/courses')}
              className="w-full py-3 rounded-xl text-xs font-semibold text-teal-300 bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center gap-1.5 transition-all"
            >
              <span>Browse All Courses</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 3: Institutional Lead */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 font-display">
                Institutional Studio
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                For accredited faculty and education partners to author, govern, audit, and disburse grant-funded curricula internationally.
              </p>
            </div>
            <button
              onClick={() => navigate('/login')}
              className="w-full py-3 rounded-xl text-xs font-semibold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 flex items-center justify-center gap-1.5 transition-all"
            >
              <span>Administrative Portal</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Global Scholar Testimonial Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative z-10 border-t border-slate-800/80">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Fellows Across Continents
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Voices of scholars advancing technical leadership under the UNESCO initiative.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel rounded-2xl p-6">
            <p className="text-xs text-slate-300 italic leading-relaxed mb-4">
              &quot;Lumina Global gave me access to high-performance MERN architecture training that was simply unavailable in my home region. The 12-week lab structure is exceptional.&quot;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-teal-500/20 text-teal-300 font-bold flex items-center justify-center text-xs">
                AK
              </div>
              <div>
                <p className="text-xs font-bold text-white">Amina Kone</p>
                <p className="text-[10px] text-teal-400">Software Fellow • Dakar, Senegal</p>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <p className="text-xs text-slate-300 italic leading-relaxed mb-4">
              &quot;The Ethical AI syllabus pushed our international squad to evaluate fairness algorithms directly on distributed datasets. A world-class educational standard.&quot;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-unesco-500/20 text-unesco-300 font-bold flex items-center justify-center text-xs">
                MR
              </div>
              <div>
                <p className="text-xs font-bold text-white">Mateo Rodriguez</p>
                <p className="text-[10px] text-teal-400">AI Fellow • Bogotá, Colombia</p>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <p className="text-xs text-slate-300 italic leading-relaxed mb-4">
              &quot;The 100% subsidized model under UNESCO SDG-4 removes all financial barriers. The live holographic preview and lab deliverables are truly futuristic.&quot;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-300 font-bold flex items-center justify-center text-xs">
                PS
              </div>
              <div>
                <p className="text-xs font-bold text-white">Priya Sharma</p>
                <p className="text-[10px] text-teal-400">Cloud Fellow • Bengaluru, India</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Bottombar />
    </div>
  );
}

export default Landing;