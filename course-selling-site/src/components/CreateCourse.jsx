import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Sparkles, 
  ArrowLeft, 
  UploadCloud, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Eye, 
  DollarSign 
} from "lucide-react";
import Appbar from "./Appbar";
import Bottombar from "./Bottombar";
import Toast from "./common/Toast";
import { courseService } from "../services/api";

function CreateCourse() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [imageLink, setImg] = useState("");
  const [published, setPublished] = useState(true);
  const [error, setError] = useState(false);
  const [errmessage, setErrmessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [toast, setToast] = useState(null);

  const fallbackImage = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60";

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!title || !desc || !price) {
      setError(true);
      setErrmessage("Please fill in the title, description, and price fields.");
      return;
    }

    setLoading(true);
    setError(false);

    try {
      await courseService.createCourse({
        title,
        description: desc,
        price,
        imageLink: imageLink || fallbackImage,
        published,
      });

      setLoading(false);
      setSuccess(true);
      setToast({
        type: 'success',
        title: 'Curriculum Published',
        message: 'New initiative registered and deployed to the course catalog.',
      });
      setTimeout(() => {
        navigate('/courses');
      }, 1200);
    } catch (err) {
      setLoading(false);
      setError(true);
      const msg = err.response?.data?.message || "Failed to publish course. Please try again.";
      setErrmessage(msg);
      setToast({
        type: 'error',
        title: 'Publishing Error',
        message: msg,
      });
    }
  };

  return (
    <div className="min-h-screen bg-cosmos-950 text-slate-100 flex flex-col relative overflow-hidden">
      <Appbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => navigate('/courses')}
            className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Studio Dashboard
          </button>
          <span className="text-xs text-teal-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> UNESCO Academic Standard
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Authoring Form */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl">
            <div className="mb-8">
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                Curriculum Authoring Studio
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Define core academic specifications, subsidized tuition rates, and publication states.
              </p>
            </div>

            {success ? (
              <div className="p-8 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-center animate-fade-in">
                <CheckCircle2 className="w-12 h-12 text-teal-400 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-white mb-2 font-display">Curriculum Published!</h3>
                <p className="text-xs text-slate-300">
                  Course module has been successfully registered on Port 3000. Redirecting to Governance Console...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Curriculum Title
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => { setTitle(e.target.value); setError(false); }}
                    placeholder="e.g. Distributed Cloud Architectures with Kubernetes"
                    className="w-full px-4 py-3.5 rounded-xl glass-input text-sm text-white placeholder-slate-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Executive Syllabus Description
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={desc}
                    onChange={(e) => { setDesc(e.target.value); setError(false); }}
                    placeholder="Provide a detailed overview of the learning outcomes, prerequisites, and milestone capstone projects..."
                    className="w-full px-4 py-3 rounded-xl glass-input text-sm text-white placeholder-slate-500 font-medium resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Subsidized Fee (₹ INR)
                    </label>
                    <div className="relative">
                      <DollarSign className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="number"
                        required
                        value={price}
                        onChange={(e) => { setPrice(e.target.value); setError(false); }}
                        placeholder="3999"
                        className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm text-white placeholder-slate-500 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Publishing State
                    </label>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setPublished(!published)}
                        className={`w-12 h-7 rounded-full transition-colors relative p-1 ${
                          published ? 'bg-emerald-500' : 'bg-slate-700'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                          published ? 'translate-x-5' : 'translate-x-0'
                        }`} />
                      </button>
                      <span className="text-xs text-slate-300 font-medium">
                        {published ? 'Published to Worldwide Catalog' : 'Save as Private Draft'}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Curriculum Cover Artwork URL
                  </label>
                  <div className="relative">
                    <UploadCloud className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="url"
                      value={imageLink}
                      onChange={(e) => setImg(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-xs text-white placeholder-slate-500 font-medium"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Leave blank to use official UNESCO high-resolution technology banner.
                  </p>
                </div>

                {error && (
                  <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium animate-shake">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errmessage}</span>
                  </div>
                )}

                <div className="pt-4 flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-unesco-600 to-teal-500 hover:from-unesco-500 hover:to-teal-400 shadow-glow-unesco hover:shadow-glow-teal flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Publishing to Core Registry...</span>
                      </>
                    ) : (
                      <>
                        <UploadCloud className="w-4 h-4" />
                        <span>Publish New Curriculum</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Live Hologram Preview Studio */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <div className="flex items-center gap-2 text-xs font-bold text-teal-400 uppercase tracking-wider mb-3">
                <Eye className="w-4 h-4" /> Live Catalog Card Preview
              </div>

              {/* Preview Card */}
              <div className="glass-panel rounded-3xl overflow-hidden border border-teal-500/30 shadow-2xl relative">
                <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                  <img
                    src={imageLink || fallbackImage}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 text-[10px] font-semibold text-teal-300 uppercase">
                    <Sparkles className="w-2.5 h-2.5 text-teal-400" />
                    <span>SDG-4 Subsidized</span>
                  </div>

                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-unesco-600/90 backdrop-blur-md text-xs font-extrabold text-white shadow-md">
                    ₹ {price || '0'}
                  </div>

                  <div className="absolute top-3 right-3">
                    {published ? (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/80 backdrop-blur-md text-[10px] font-bold text-slate-950 uppercase">
                        Published
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-amber-500/80 backdrop-blur-md text-[10px] font-bold text-slate-950 uppercase">
                        Draft
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-display font-bold text-lg text-white mb-2 line-clamp-1">
                    {title || "Untitled Curriculum Initiative"}
                  </h3>
                  <p className="text-slate-300 text-xs line-clamp-2 leading-relaxed mb-4 font-light">
                    {desc || "Detailed curriculum overview will render here as you type..."}
                  </p>

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                    <span>12-Week Syllabus</span>
                    <span className="text-teal-300 font-semibold">UNESCO Verified</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-4 rounded-2xl glass-panel border border-white/5 text-xs text-slate-400">
                <p className="font-semibold text-white mb-1">Decoupled Architecture Notice</p>
                <p className="leading-relaxed">
                  Payload is transmitted securely to the Node.js/Express backend on Port 3000 and committed directly to the persistent JSON database layer.
                </p>
              </div>
            </div>
          </div>

        </div>

      </main>

      <Toast toast={toast} onClose={() => setToast(null)} />
      <Bottombar />
    </div>
  );
}

export default CreateCourse;