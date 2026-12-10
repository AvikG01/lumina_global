import { useNavigate } from "react-router-dom";
import { Globe, ShieldCheck } from "lucide-react";

function Bottombar() {
  const navigate = useNavigate();

  return (
    <footer className="w-full bg-cosmos-950 border-t border-white/10 text-slate-400 text-xs mt-auto relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Brand & Mandate */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-unesco-600 to-teal-400 flex items-center justify-center text-slate-950 shadow-glow-unesco">
                <Globe className="w-4 h-4 stroke-[2.5]" />
              </div>
              <span className="font-display font-extrabold text-lg text-white tracking-tight">
                Lumina Global
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20">
                UNESCO SDG-4
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-md font-light">
              Lumina Global is an international digital learning consortium delivering certified, subsidized technical bootcamps, AI governance curricula, and digital fellowships to empower 100M+ global scholars by 2030.
            </p>

            <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>International Network Telemetry: 142 Nodes Active • Latency 14ms</span>
            </div>
          </div>

          {/* Academic Portals */}
          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider text-xs mb-3 font-display">
              Curriculum Portals
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button
                  onClick={() => navigate('/user/courses')}
                  className="hover:text-teal-300 transition-colors"
                >
                  Global Course Catalog
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/user/purchasedcourses')}
                  className="hover:text-teal-300 transition-colors"
                >
                  Scholar Learning Vault
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/register')}
                  className="hover:text-teal-300 transition-colors"
                >
                  Fellowship Enrollment
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/courses')}
                  className="hover:text-teal-300 transition-colors"
                >
                  Institutional Admin Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Institutional Governance */}
          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider text-xs mb-3 font-display">
              Global Governance
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                <span>UNESCO Open Badges 3.0</span>
              </li>
              <li>
                <span>Cross-Border Academic Transfer</span>
              </li>
              <li>
                <span>Immutable Completion Dossiers</span>
              </li>
              <li>
                <span>ISO-27001 Data Confidentiality</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} Lumina Global. United Nations Educational, Scientific and Cultural Organization (SDG-4 Initiative).
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400 cursor-pointer">Universal Academic License</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Data Ethics Standard</span>
            <span>•</span>
            <span className="text-teal-400 font-semibold">Port 3000 REST Engine</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Bottombar;
