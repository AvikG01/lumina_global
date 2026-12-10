import { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, 
  Sparkles, 
  Save, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Eye 
} from "lucide-react";
import Appbar from "./Appbar";
import Bottombar from "./Bottombar";
import Toast from "./common/Toast";
import { courseService } from "../services/api";

function EditCourse() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");
  const [published, setPublished] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState(false);
  const [errmessage, setErrmessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [toast, setToast] = useState(null);

  const fetchCourseDetail = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await courseService.getAdminCourseById(id);
      setTitle(res.data.title || "");
      setDesc(res.data.description || "");
      setPrice(res.data.price || "");
      setImg(res.data.imageLink || "");
      setPublished(Boolean(res.data.published));
    } catch (err) {
      console.error("Failed to load course details:", err);
      setError(true);
      setToast({
        type: 'error',
        title: 'Curriculum Retrieval Failed',
        message: 'Could not fetch course details from the server.',
      });
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchCourseDetail();
  }, [fetchCourseDetail]);

  const handleUpdate = async (e) => {
    if (e) e.preventDefault();
    setIsUpdating(true);
    setError(false);

    try {
      await courseService.updateCourse(id, {
        title,
        description: desc,
        price,
        imageLink: img,
        published,
      });

      setIsUpdating(false);
      setSuccess(true);
      setToast({
        type: 'success',
        title: 'Changes Committed',
        message: 'Curriculum specifications updated successfully.',
      });
      setTimeout(() => {
        navigate('/courses');
      }, 1200);
    } catch (err) {
      setIsUpdating(false);
      setError(true);
      const msg = err.response?.data?.message || err.message;
      setErrmessage(msg);
      setToast({
        type: 'error',
        title: 'Update Error',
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
          <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Institutional Modification Studio
          </span>
        </div>

        {isLoading ? (
          <div className="h-64 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 text-teal-400 animate-spin" />
            <p className="text-xs text-slate-400">Loading curriculum dossier from registry...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Edit Form */}
            <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl">
              <div className="mb-8">
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  Modify Curriculum
                </h1>
                <p className="text-slate-400 text-xs sm:text-sm mt-1">
                  Update course syllabus, tuition grant quotas, or alter publication status.
                </p>
              </div>

              {success ? (
                <div className="p-8 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-center animate-fade-in">
                  <CheckCircle2 className="w-12 h-12 text-teal-400 mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-white mb-2 font-display">Curriculum Updated!</h3>
                  <p className="text-xs text-slate-300">
                    Changes committed to the database layer. Redirecting to Governance Console...
                  </p>
                </div>
              ) : (
                <form onSubmit={handleUpdate} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Curriculum Title
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl glass-input text-sm text-white font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Curriculum Description
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={desc}
                      onChange={(e) => setDesc(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl glass-input text-sm text-white font-medium resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Subsidized Fee (₹ INR)
                      </label>
                      <input
                        type="number"
                        required
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl glass-input text-sm text-white font-medium"
                      />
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
                          {published ? 'Published Worldwide' : 'Draft Mode'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Artwork Banner URL
                    </label>
                    <input
                      type="url"
                      value={img}
                      onChange={(e) => setImg(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl glass-input text-xs text-white font-medium"
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium animate-shake">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errmessage || "Failed to update course."}</span>
                    </div>
                  )}

                  <div className="pt-4 flex items-center gap-3">
                    <button
                      type="submit"
                      disabled={isUpdating}
                      className="flex-1 py-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-unesco-600 to-teal-500 hover:from-unesco-500 hover:to-teal-400 shadow-glow-unesco hover:shadow-glow-teal flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                    >
                      {isUpdating ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Committing Changes...</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4" />
                          <span>Save & Deploy Updates</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Live Hologram Preview */}
            <div className="lg:col-span-5">
              <div className="sticky top-24">
                <div className="flex items-center gap-2 text-xs font-bold text-teal-400 uppercase tracking-wider mb-3">
                  <Eye className="w-4 h-4" /> Live Hologram Preview
                </div>

                <div className="glass-panel rounded-3xl overflow-hidden border border-teal-500/30 shadow-2xl relative">
                  <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                    <img
                      src={img || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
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
                      {title || "Untitled Curriculum"}
                    </h3>
                    <p className="text-slate-300 text-xs line-clamp-2 leading-relaxed mb-4 font-light">
                      {desc || "Course overview will render dynamically as you edit..."}
                    </p>

                    <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                      <span>12-Week Syllabus</span>
                      <span className="text-teal-300 font-semibold">UNESCO Verified</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </main>

      <Toast toast={toast} onClose={() => setToast(null)} />
      <Bottombar />
    </div>
  );
}

export default EditCourse;