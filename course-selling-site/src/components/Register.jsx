import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Sparkles, 
  ShieldCheck, 
  UserPlus, 
  Lock, 
  Mail, 
  ArrowRight, 
  AlertCircle, 
  Loader2, 
  CheckCircle2 
} from "lucide-react";
import Appbar from "./Appbar";
import { authService } from "../services/api";

function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(false);
  const [errmessage, setErrmessage] = useState("");
  const [isStudent, setIsStudent] = useState(true); // true = Student, false = Admin
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e) => {
    if (e) e.preventDefault();
    if (!email || !password) {
      setError(true);
      setErrmessage("Please enter valid credentials.");
      return;
    }
    if (confirmPassword && password !== confirmPassword) {
      setError(true);
      setErrmessage("Passwords do not match.");
      return;
    }

    setLoading(true);
    setError(false);
    setErrmessage("");

    try {
      if (isStudent) {
        await authService.signupUser(email, password);
      } else {
        await authService.signupAdmin(email, password);
      }

      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        navigate('/login', {
          state: {
            alert: `Fellowship registration successful! Please authenticate with your ${isStudent ? 'Scholar' : 'Institutional Admin'} credentials.`,
            alertType: 'info',
            roleRequired: isStudent ? 'student' : 'admin',
          },
        });
      }, 1200);
    } catch (err) {
      setLoading(false);
      setError(true);
      setErrmessage(
        err.response?.data?.message || "Registration failed. An account with this identifier may already exist."
      );
    }
  };

  return (
    <div className="min-h-screen bg-cosmos-950 text-slate-100 flex flex-col relative overflow-hidden">
      <Appbar />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-8 relative z-10">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-2xl">
          
          {/* Left Column: UNESCO Mission Pavilion */}
          <div className="lg:col-span-5 p-8 sm:p-12 bg-gradient-to-br from-unesco-900/60 via-cosmos-900/80 to-cosmos-950 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-6">
                <Sparkles className="w-3.5 h-3.5" /> UNESCO SDG-4 Fellowship
              </div>
              
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-4 leading-tight">
                Unlock Universal Educational Equity
              </h2>
              
              <p className="text-slate-300 text-sm leading-relaxed mb-8">
                Join our decentralized global fellowship. Every registered scholar gains direct access to peer-reviewed technical courses, live interactive weekly curricula, and verified cross-border accreditation.
              </p>

              <div className="space-y-3.5 pt-4 border-t border-white/10">
                <div className="flex items-center gap-3 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>100% Subsidized Institutional Access</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>Global Industry & Academic Recognition</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>Direct Self-Paced Learning Dossier</span>
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-400 pt-6 border-t border-white/5">
              <span>Aligned with the United Nations 2030 Agenda</span>
            </div>
          </div>

          {/* Right Column: Registration Form */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-slate-900/40">
            <div className="max-w-md w-full mx-auto">
              
              <div className="mb-8">
                <h3 className="font-display font-bold text-2xl text-white">Create Lumina Account</h3>
                <p className="text-sm text-slate-400 mt-1">Enroll as a global scholar or administrative lead</p>
              </div>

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
                  <UserPlus className="w-4 h-4" />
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

              {success ? (
                <div className="p-6 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-center animate-fade-in">
                  <CheckCircle2 className="w-12 h-12 text-teal-400 mx-auto mb-3" />
                  <h4 className="text-lg font-bold text-white mb-1">Registration Complete!</h4>
                  <p className="text-xs text-slate-300">
                    Account created successfully. Transferring to authentication portal...
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      {isStudent ? 'Scholar Email / Handle' : 'Administrator Email'}
                    </label>
                    <div className="relative">
                      <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(false); }}
                        placeholder="fellow@lumina.org"
                        className="w-full pl-12 pr-4 py-3.5 rounded-xl glass-input text-sm text-white placeholder-slate-500 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Create Password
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

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => { setConfirmPassword(e.target.value); setError(false); }}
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
                    className="w-full py-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-unesco-600 to-teal-500 hover:from-unesco-500 hover:to-teal-400 shadow-glow-unesco hover:shadow-glow-teal flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 mt-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Registering Fellowship Profile...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Registration</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

              <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-slate-400">
                <span>Already registered with Lumina? </span>
                <button
                  onClick={() => navigate('/login')}
                  className="text-teal-400 hover:text-teal-300 font-semibold underline underline-offset-4 ml-1"
                >
                  Sign In to Portal
                </button>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default Register;