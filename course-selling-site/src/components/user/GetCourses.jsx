import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Compass, 
  Search, 
  BookOpen, 
  Layers, 
  X, 
  RotateCcw 
} from 'lucide-react';
import Appbar from '../Appbar';
import Bottombar from '../Bottombar';
import Course from './Course';
import { CourseCardSkeleton } from '../common/Skeletons';
import Toast from '../common/Toast';
import { courseService } from '../../services/api';

const categories = [
  "All Curricula",
  "Full Stack & Web",
  "Artificial Intelligence",
  "Design Systems",
  "Cloud & Security"
];

const GetCourses = () => {
  const [courses, setCourses] = useState([]);
  const [purCourses, setPurCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Curricula");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCatalog();
  }, []);

  const fetchCatalog = async () => {
    setLoading(true);
    try {
      const res = await courseService.getUserCourses();
      setCourses(res.data.courses || []);
      setPurCourses(res.data.purchasedCourses || []);
    } catch (err) {
      console.error("Failed to load global course catalog:", err);
      setToast({
        type: 'error',
        title: 'Network Synchronization Error',
        message: 'Failed to retrieve course catalog from Lumina Core. Please verify connectivity.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEnrollSuccess = (courseId) => {
    setPurCourses(prev => [...prev, courseId]);
    setToast({
      type: 'success',
      title: 'UNESCO Grant Awarded',
      message: 'Course grant successfully allocated. Module unlocked in your Learning Vault.',
    });
  };

  const filteredCourses = courses.filter((c) => {
    const matchesSearch = 
      c.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedCategory === "All Curricula") return matchesSearch;
    if (selectedCategory === "Full Stack & Web") {
      return matchesSearch && (c.title?.toLowerCase().includes('mern') || c.title?.toLowerCase().includes('stack') || c.title?.toLowerCase().includes('web'));
    }
    if (selectedCategory === "Artificial Intelligence") {
      return matchesSearch && (c.title?.toLowerCase().includes('ai') || c.title?.toLowerCase().includes('machine') || c.title?.toLowerCase().includes('learning'));
    }
    if (selectedCategory === "Design Systems") {
      return matchesSearch && (c.title?.toLowerCase().includes('design') || c.title?.toLowerCase().includes('ui') || c.title?.toLowerCase().includes('ux'));
    }
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-cosmos-950 text-slate-100 flex flex-col relative overflow-hidden">
      <Appbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        
        {/* Marketplace Hero Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800/80 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-2">
              <Compass className="w-3.5 h-3.5" /> UNESCO Academic Catalog
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              Global Learning Initiatives
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Select accredited technical and scientific curricula subsidized under global equity grants.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/user/purchasedcourses')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-teal-300 bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/30 transition-all shadow-sm"
            >
              <BookOpen className="w-4 h-4 text-teal-400" />
              <span>My Enrolled Vault ({purCourses.length})</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-unesco-600 text-white shadow-glow-unesco'
                    : 'glass-panel text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search initiatives..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl glass-input text-xs text-white placeholder-slate-500 font-medium"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm("")} 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Catalog Grid with Loading Skeletons & Empty States */}
        {loading ? (
          <CourseCardSkeleton count={6} />
        ) : filteredCourses.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center max-w-lg mx-auto">
            <Layers className="w-12 h-12 text-slate-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-2 font-display">No Initiatives Match Your Query</h3>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              We couldn&apos;t find any accredited curriculum matching your search terms. Try adjusting your query or reset filters.
            </p>
            <button
              onClick={() => { setSearchTerm(""); setSelectedCategory("All Curricula"); }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-unesco-600 hover:bg-unesco-500 transition-all shadow-glow-unesco"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((c) => {
              const isPurchased = purCourses.includes(c._id);
              return (
                <Course
                  key={c._id}
                  id={c._id}
                  title={c.title}
                  description={c.description}
                  price={c.price}
                  imgLink={c.imageLink}
                  isPurchased={isPurchased}
                  onEnrollSuccess={() => handleEnrollSuccess(c._id)}
                />
              );
            })}
          </div>
        )}

      </main>

      {/* Dynamic Toast Feedback */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      <Bottombar />
    </div>
  );
};

export default GetCourses;