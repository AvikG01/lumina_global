import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ShieldCheck, 
  Plus, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  Layers, 
  Loader2, 
  AlertTriangle,
  LayoutGrid,
  Table as TableIcon,
  Search,
  TrendingUp,
  FileText
} from "lucide-react";
import Appbar from "./Appbar";
import Bottombar from "./Bottombar";
import { MetricCardSkeleton, TableRowSkeleton, CourseCardSkeleton } from "./common/Skeletons";
import Toast from "./common/Toast";
import { courseService } from "../services/api";

function ShowCourses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all', 'published', 'draft'
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await courseService.getAdminCourses();
      setCourses(res.data.courses || []);
    } catch (err) {
      console.error("Failed to load admin courses:", err);
      setToast({
        type: 'error',
        title: 'Console Synchronization Error',
        message: 'Could not load curriculum repository from Port 3000.',
      });
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await courseService.deleteCourse(deleteId);
      setCourses(prev => prev.filter(c => c._id !== deleteId));
      setDeleteId(null);
      setToast({
        type: 'success',
        title: 'Curriculum Deleted',
        message: 'Curriculum module was successfully removed from repository.',
      });
    } catch (err) {
      setToast({
        type: 'error',
        title: 'Deletion Failed',
        message: err.response?.data?.message || err.message,
      });
    } finally {
      setDeleting(false);
    }
  };

  const filteredCourses = courses.filter(c => {
    const matchesSearch = 
      c.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (statusFilter === 'published') return matchesSearch && c.published;
    if (statusFilter === 'draft') return matchesSearch && !c.published;
    return matchesSearch;
  });

  const publishedCount = courses.filter(c => c.published).length;
  const draftCount = courses.length - publishedCount;

  return (
    <div className="min-h-screen bg-cosmos-950 text-slate-100 flex flex-col relative overflow-hidden">
      <Appbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        
        {/* Executive Management Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800/80 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5" /> Institutional Administration Console
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              Curriculum Governance Console
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Audit accredited initiatives, publish new curricular modules, and review subsidized cohort grants.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/createCourse')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-unesco-600 to-teal-500 hover:from-unesco-500 hover:to-teal-400 shadow-glow-unesco hover:shadow-glow-teal transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Curriculum</span>
            </button>
          </div>
        </div>

        {/* Executive Overview KPI Cards */}
        {loading ? (
          <div className="mb-8">
            <MetricCardSkeleton count={4} />
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="glass-panel rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Total Curricula</span>
                <Layers className="w-4 h-4 text-teal-400" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                {courses.length}
              </p>
              <p className="text-[10px] text-teal-300 mt-1 uppercase font-semibold">
                Accredited Modules
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Live Published</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-emerald-300 font-display">
                {publishedCount}
              </p>
              <p className="text-[10px] text-slate-400 mt-1 uppercase font-semibold">
                Active Worldwide
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Draft Status</span>
                <FileText className="w-4 h-4 text-amber-400" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-amber-300 font-display">
                {draftCount}
              </p>
              <p className="text-[10px] text-slate-400 mt-1 uppercase font-semibold">
                Pending Governance
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Subsidized Volume</span>
                <TrendingUp className="w-4 h-4 text-unesco-400" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                ₹ {courses.reduce((acc, c) => acc + (Number(c.price) || 0), 0).toLocaleString()}
              </p>
              <p className="text-[10px] text-slate-400 mt-1 uppercase font-semibold">
                Grant Allocation
              </p>
            </div>
          </div>
        )}

        {/* Console Controls: Search, Status Filter, and View Mode Switcher */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter curriculum titles or topics..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-xs text-white placeholder-slate-500 font-medium"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="py-2.5 px-3 rounded-xl glass-input text-xs text-slate-300 font-semibold cursor-pointer shrink-0"
            >
              <option value="all" className="bg-slate-900 text-white">All Status</option>
              <option value="published" className="bg-slate-900 text-white">Published</option>
              <option value="draft" className="bg-slate-900 text-white">Drafts</option>
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/80 border border-white/10 self-end md:self-auto">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'grid'
                  ? 'bg-unesco-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden sm:inline">Cards</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'table'
                  ? 'bg-unesco-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Table View"
            >
              <TableIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Table</span>
            </button>
          </div>
        </div>

        {/* Content Display: Grid or Responsive Data Table */}
        {loading ? (
          viewMode === 'grid' ? <CourseCardSkeleton count={3} /> : <TableRowSkeleton rows={4} />
        ) : filteredCourses.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center max-w-lg mx-auto">
            <Layers className="w-12 h-12 text-slate-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 font-display">No Curricula Located</h3>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              No course records match your current filter criteria or the curriculum repository is empty.
            </p>
            <div className="flex items-center justify-center gap-3">
              {searchTerm && (
                <button
                  onClick={() => { setSearchTerm(""); setStatusFilter("all"); }}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 glass-panel hover:text-white"
                >
                  Reset Filters
                </button>
              )}
              <button
                onClick={() => navigate('/createCourse')}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-unesco-600 hover:bg-unesco-500 shadow-glow-unesco"
              >
                Create First Curriculum
              </button>
            </div>
          </div>
        ) : viewMode === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <div
                key={course._id}
                className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col justify-between group border border-white/10 shadow-lg"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    <img
                      src={course.imageLink || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    
                    <div className="absolute top-3 left-3">
                      {course.published ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/80 backdrop-blur-md text-[10px] font-bold text-slate-950 uppercase tracking-wide flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 stroke-[3]" /> Published
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-amber-500/80 backdrop-blur-md text-[10px] font-bold text-slate-950 uppercase tracking-wide">
                          Draft
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md text-xs font-bold text-teal-300 border border-white/10">
                      ₹ {course.price}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display font-bold text-lg text-white mb-2 line-clamp-1 group-hover:text-teal-300 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-slate-300 text-xs line-clamp-2 leading-relaxed mb-4 font-light">
                      {course.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-white/5 flex items-center gap-2">
                  <button
                    onClick={() => navigate(`/courses/${course._id}`)}
                    className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-teal-400" />
                    <span>Edit Studio</span>
                  </button>

                  <button
                    onClick={() => setDeleteId(course._id)}
                    className="p-2.5 rounded-xl text-xs font-semibold text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 transition-all"
                    title="Delete Curriculum"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Responsive Data Table View */
          <div className="glass-panel rounded-3xl overflow-hidden border border-white/10 shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900/80 border-b border-white/10 text-slate-400 font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="p-4 sm:px-6">Curriculum</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Subsidized Fee</th>
                    <th className="p-4 text-right sm:px-6">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredCourses.map((c) => (
                    <tr key={c._id} className="hover:bg-white/5 transition-colors group">
                      <td className="p-4 sm:px-6 flex items-center gap-3">
                        <img
                          src={c.imageLink || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
                          alt={c.title}
                          className="w-12 h-12 rounded-xl object-cover shrink-0 border border-white/10"
                        />
                        <div>
                          <p className="font-bold text-white text-sm group-hover:text-teal-300 transition-colors">
                            {c.title}
                          </p>
                          <p className="text-slate-400 text-xs line-clamp-1 max-w-md font-light">
                            {c.description}
                          </p>
                        </div>
                      </td>

                      <td className="p-4">
                        {c.published ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                            <CheckCircle2 className="w-3 h-3" /> Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                            Draft
                          </span>
                        )}
                      </td>

                      <td className="p-4 font-mono font-bold text-slate-200">
                        ₹ {c.price}
                      </td>

                      <td className="p-4 text-right sm:px-6">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => navigate(`/courses/${c._id}`)}
                            className="p-2 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 border border-teal-500/30 transition-all"
                            title="Edit Curriculum"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteId(c._id)}
                            className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 transition-all"
                            title="Delete Curriculum"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

      {/* Confirmation Modal for Course Deletion */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md glass-panel rounded-3xl p-6 sm:p-8 border border-rose-500/30 shadow-2xl">
            <div className="flex items-center gap-3 text-rose-400 mb-4">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="font-display font-bold text-lg text-white">Confirm Removal</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-6">
              Are you sure you want to delete this curriculum? All enrolled cohorts and active fellowships associated with this module will be permanently impacted.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white glass-panel"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deleting}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 shadow-md flex items-center gap-2 disabled:opacity-50"
              >
                {deleting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Removing...</span>
                  </>
                ) : (
                  <span>Delete Curriculum</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Toast Feedback */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      <Bottombar />
    </div>
  );
}

export default ShowCourses;