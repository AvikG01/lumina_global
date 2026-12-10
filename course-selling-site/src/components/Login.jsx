import { useState, useEffect } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { 
  Globe, 
  ShieldCheck, 
  UserCheck, 
  Lock, 
  Mail, 
  ArrowRight, 
  AlertCircle, 
  AlertTriangle,
  CheckCircle2,
  Info,
  Loader2, 
  Zap,
  X
} from "lucide-react";
import Appbar from "./Appbar";
import { 
  authService, 
  getAdminToken, 
  getUserToken, 
  getStoredUsername,
  isTokenValid
} from "../services/api";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const [error, setError] = useState(false);
  const [errmessage, setErrmessage] = useState("");
  const [isStudent, setIsStudent] = useState(true); // true = Student, false = Admin
  const [loading, setLoading] = useState(false);

  // Navigation Guard & Session Alert State
  const [feedbackAlert, setFeedbackAlert] = useState(null);

  // Check existing session
  const adminToken = getAdminToken();
  const userToken = getUserToken();
  const existingUser = getStoredUsername();
  const hasActiveSession = Boolean(
    (adminToken && isTokenValid(adminToken)) || 
    (userToken && isTokenValid(userToken))
  );

  useEffect(() => {
    // 1. Check React Router navigation state passed from ProtectedRoute
    if (location.state?.alert) {
      setFeedbackAlert({
        message: location.state.alert,
        type: location.state.alertType || 'warning',
      });

      if (location.state.roleRequired === 'admin') {
        setIsStudent(false);
      } else if (location.state.roleRequired === 'student') {
        setIsStudent(true);
      }
    } 
    // 2. Check query params (e.g. from Axios interceptor or direct links)
    else if (searchParams.get('alert') === 'session_expired') {
      setFeedbackAlert({
        message: 'Your authenticated session has expired. Please sign in again to continue.',
        type: 'warning',
      });
    } else if (searchParams.get('alert') === 'logged_out') {
      setFeedbackAlert({
        message: 'You have been securely signed out of Lumina Global.',
        type: 'info',
      });
    }
  }, [location.state, searchParams]);

  const handleFillDemo = (role) => {
    if (role === 'student') {
      setIsStudent(true);
      setEmail('user@coursify.com');
      setPass('password123');
      setError(false);
    } else {
      setIsStudent(false);
      setEmail('admin@coursify.com');
      setPass('password123');
      setError(false);
    }
  };

  const handleLogin = async (e) => {
    if (e) e.preventDefault();
    if (!email || !password) {
      setError(true);
      setErrmessage("Please enter both credentials.");
      return;
    }

    setLoading(true);
    setError(false);
    setErrmessage("");

    try {
      if (isStudent) {
        // Authenticate Student
        const res = await authService.loginUser(email, password);
        const token = res.data.token;

        // Strict storage key convention: 'token' & 'user' for Student
        localStorage.setItem('token', token);
        localStorage.setItem('user', email);

        // Clear opposing role keys to prevent session collisions
        localStorage.removeItem('access_token');
        localStorage.removeItem('username');

        // Dispatch unified auth change event
        window.dispatchEvent(new Event('lumina-auth-change'));

        setLoading(false);

        // Redirect to intended route or default student catalog
        const destination = location.state?.from?.pathname 
          ? location.state.from.pathname + (location.state.from.search || '')
          : '/user/courses';
        navigate(destination, { replace: true });
      } else {
        // Authenticate Institutional Admin
        const res = await authService.loginAdmin(email, password);
        const token = res.data.token;

        // Strict storage key convention: 'access_token' & 'username' for Admin
        localStorage.setItem('access_token', token);
        localStorage.setItem('username', email);

        // Clear opposing role keys to prevent session collisions
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        // Dispatch unified auth change event
        window.dispatchEvent(new Event('lumina-auth-change'));

        setLoading(false);

        // Redirect to intended route or default admin dashboard
        const destination = location.state?.from?.pathname 
          ? location.state.from.pathname + (location.state.from.search || '')
          : '/courses';
        navigate(destination, { replace: true });
      }
    } catch (err) {
      setLoading(false);
      setError(true);
      setErrmessage(
        err.response?.data?.message || "Invalid credentials. Please verify your email and password."
      );
    }
  };

  return (
    <div className="min-h-screen bg-cosmos-950 text-slate-100 flex flex-col relative overflow-hidden">
      <Appbar />

      {/* Main Dual-Pane Auth Container */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8 relative z-10">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-2xl">
          
          {/* Left Column: UNESCO Mission Pavilion */}
          <div className="lg:col-span-5 p-8 sm:p-12 bg-gradient-to-br from-unesco-900/60 via-cosmos-900/80 to-cosmos-950 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-6">
                <Globe className="w-3.5 h-3.5" /> UNESCO SDG-4 Gateway
              </div>
              
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-4 leading-tight">
                Empowering Minds Across Continents
              </h2>
              
              <p className="text-slate-300 text-sm leading-relaxed mb-8">
                Sign in to Lumina Global to access your verified course curriculum, track self-paced learning milestones, and manage subsidized institutional grant programs.
              </p>

              {/* Instant Evaluation Quick-Fill Pills */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-700/60 mb-6">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-400 mb-3 uppercase tracking-wider">
                  <Zap className="w-3.5 h-3.5" /> Instant Demo Credentials
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleFillDemo('student')}
                    className={`p-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                      isStudent 
                        ? 'bg-unesco-600/40 border border-teal-400 text-white shadow-glow-unesco' 
                        : 'bg-slate-800/60 border border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    <p className="text-teal-300 font-bold">Demo Scholar</p>
                    <p className="text-[10px] text-slate-400 truncate">user@coursify.com</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFillDemo('admin')}
                    className={`p-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                      !isStudent 
                        ? 'bg-amber-600/40 border border-amber-400 text-white shadow-md' 
                        : 'bg-slate-800/60 border border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    <p className="text-amber-300 font-bold">Demo Admin</p>
                    <p className="text-[10px] text-slate-400 truncate">admin@coursify.com</p>
                  </button>
                </div>
              </div>
            </div>

            {/* Active Session Notification if already signed in */}
            {hasActiveSession && (
              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-xs text-slate-200">
                    Active session: <strong className="text-white">{existingUser}</strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(adminToken ? '/courses' : '/user/courses')}
                  className="text-xs text-teal-300 hover:text-teal-200 font-semibold underline underline-offset-2"
                >
                  Dashboard
                </button>
              </div>
            )}

            <div className="text-xs text-slate-400 pt-6 border-t border-white/5 flex items-center justify-between">
              <span>Verified TLS Protocol</span>
              <span className="text-teal-400">ISO-27001 Aligned</span>
            </div>
          </div>

          {/* Right Column: Interactive Glassmorphic Login Form */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-slate-900/40">
            <div className="max-w-md w-full mx-auto">
              
              {/* Header */}
              <div className="mb-6">
                <h3 className="font-display font-bold text-2xl text-white">Sign In to Lumina</h3>
                <p className="text-sm text-slate-400 mt-1">Select your access persona to authenticate</p>
              </div>

              {/* Navigation Guard / Expiry Feedback Alert Banner */}
              {feedbackAlert && (
                <div className={`mb-6 p-4 rounded-2xl border flex items-start gap-3 relative animate-fade-in ${
                  feedbackAlert.type === 'error'
                    ? 'bg-rose-500/15 border-rose-500/30 text-rose-200'
                    : feedbackAlert.type === 'info'
                    ? 'bg-teal-500/15 border-teal-500/30 text-teal-200'
                    : 'bg-amber-500/15 border-amber-500/30 text-amber-200'
                }`}>
                  {feedbackAlert.type === 'error' ? (
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  ) : feedbackAlert.type === 'info' ? (
                    <Info className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 pr-4">
                    <p className="text-xs font-semibold leading-relaxed">
                      {feedbackAlert.message}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFeedbackAlert(null)}
                    className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
                    aria-label="Dismiss alert"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Persona Switcher Tabs */}
              <div className="grid grid-cols-2 p-1.5 rounded-2xl bg-slate-950/80 border border-white/10 mb-8">
                <button
                  type="button"
                  onClick={() => { setIsStudent(true); setError(false); }}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isStudent
                      ? 'bg-unesco-600 text-white shadow-glow-unesco'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Global Fellow / Learner</span>
                </button>

                <button
                  type="button"
                  onClick={() => { setIsStudent(false); setError(false); }}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    !isStudent
                      ? 'bg-amber-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Institutional Admin</span>
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    {isStudent ? 'Scholar Email / Username' : 'Administrator Email'}
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setError(false); }}
                      placeholder={isStudent ? "student@lumina.org" : "admin@coursify.com"}
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl glass-input text-sm text-white placeholder-slate-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Security Password
                  </label>
                  <div className="relative">
                    <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => { setPass(e.target.value); setError(false); }}
                      placeholder="••••••••••••"
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl glass-input text-sm text-white placeholder-slate-500 font-medium"
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium animate-shake">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errmessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-unesco-600 to-teal-500 hover:from-unesco-500 hover:to-teal-400 shadow-glow-unesco hover:shadow-glow-teal flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Authenticating Credentials...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In as {isStudent ? 'Scholar' : 'Admin'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Footer Switch */}
              <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-slate-400">
                <span>New to Lumina Global? </span>
                <button
                  onClick={() => navigate('/register')}
                  className="text-teal-400 hover:text-teal-300 font-semibold underline underline-offset-4 ml-1"
                >
                  Apply for Fellowship Enrollment
                </button>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default Login;