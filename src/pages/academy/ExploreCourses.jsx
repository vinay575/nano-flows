import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { coursesAPI } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { FiSearch, FiLogOut } from 'react-icons/fi';

const ExploreCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const categories = ['Web Development', 'Backend Development', 'Data Science', 'Mobile Development', 'DevOps', 'AI & ML'];

  useEffect(() => {
    fetchCourses();
  }, [searchTerm, category, sortBy]);

  const fetchCourses = async () => {
    try {
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (category) params.category = category;
      if (sortBy) params.sortBy = sortBy;

      const response = await coursesAPI.getAll(params);
      setCourses(response.data.courses);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/academy/login');
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-xl font-semibold text-slate-900">
            NanoFlows Academy
          </Link>

          <div className="relative ml-auto hidden w-full max-w-md flex-1 lg:block">
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for courses, instructors, or topics"
              className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-5 text-sm text-slate-900 shadow-sm transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/academy/dashboard"
              className="inline-flex items-center rounded-full border border-emerald-500/50 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-500/20"
            >
              My learning
            </Link>
            <div className="hidden text-sm text-slate-500 sm:block">
              Welcome, <span className="font-semibold text-slate-700">{user?.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-emerald-400 hover:text-emerald-500"
              title="Log out"
            >
              <FiLogOut size={18} />
            </button>
          </div>
        </div>

        <div className="border-t border-slate-200/60 px-4 py-3 sm:px-6 lg:hidden">
          <div className="relative">
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search courses"
              className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-5 text-sm text-slate-900 shadow-sm transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-slate-900 p-8 text-white shadow-2xl shadow-emerald-500/20 lg:p-12">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
              Learning paths
            </span>
            <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Master AI, engineering, and product innovation with industry-grade courses
            </h1>
            <p className="text-base text-white/80">
              Build job-ready skills, earn certificates, and accelerate your career with NanoFlows Academy’s curated curriculum.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-white/80">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                Fresh content every week
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                Guided projects & certifications
              </span>
            </div>
          </div>
        </section>

        <section className="mt-10 space-y-8">
          <div className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-lg shadow-slate-900/30 backdrop-blur">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">Explore courses</h2>
                <p className="mt-1 text-sm text-white/70">Search full catalog, filter by category, and sort by pricing.</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-sm text-white/60" htmlFor="sort">
                  Sort by
                </label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm text-white transition focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
                >
                  <option value="">Recommended</option>
                  <option value="price_low">Price: Low to high</option>
                  <option value="price_high">Price: High to low</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCategory('')}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  category === ''
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                    : 'bg-white/10 text-white hover:bg-white/15'
                }`}
              >
                All categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    category === cat
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                      : 'bg-white/10 text-white hover:bg-white/15'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center rounded-3xl border border-white/5 bg-white/5 py-20 text-white/70 shadow-inner shadow-black/20">
              <div className="text-lg">Loading courses…</div>
            </div>
          ) : courses.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 py-16 text-center text-white/70">
              <p className="text-xl font-semibold">No courses match your filters.</p>
              <p className="mt-2 text-sm">Try adjusting your search or category selection.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/60 shadow-xl shadow-slate-950/40 transition hover:-translate-y-1 hover:border-emerald-400/60 hover:shadow-emerald-500/30"
                >
                  <div className="relative">
                    <img
                      src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3'}
                      alt={course.title}
                      className="h-48 w-full object-cover"
                    />
                    <span className="absolute right-4 top-4 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                      {course.level || 'All levels'}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                      {course.category}
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-white group-hover:text-emerald-200">
                      {course.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm text-white/70">{course.description}</p>
                    <div className="mt-4 flex items-center justify-between text-sm text-white/60">
                      <span>Instructor: {course.instructor_name}</span>
                      <span>{course.duration || 'Self-paced'}</span>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <div className="text-2xl font-semibold text-emerald-400">₹{course.price}</div>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                        {course.lessons ? `${course.lessons} lessons` : 'On-demand video'}
                      </span>
                    </div>
                    <Link
                      to={`/academy/course/${course.id}`}
                      className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:bg-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                    >
                      View course details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default ExploreCourses;
