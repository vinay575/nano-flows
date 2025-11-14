import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { coursesAPI, purchasesAPI } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiLogOut,
  FiDollarSign,
  FiUsers,
  FiBook,
  FiTrendingUp,
  FiFilter,
  FiSearch,
  FiZap
} from 'react-icons/fi';

const AdminDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [stats, setStats] = useState({ totalRevenue: 0, totalCourses: 0, totalPurchases: 0 });
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [coursesRes, purchasesRes] = await Promise.all([
        coursesAPI.getAllAdmin(),
        purchasesAPI.getAllPurchases()
      ]);

      setCourses(coursesRes.data.courses);
      setPurchases(purchasesRes.data.purchases);

      const totalRevenue = purchasesRes.data.purchases.reduce(
        (sum, purchase) => sum + parseFloat(purchase.amount || 0),
        0
      );

      setStats({
        totalRevenue,
        totalCourses: coursesRes.data.courses.length,
        totalPurchases: purchasesRes.data.purchases.length
      });
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCourse = async (id) => {
    if (!confirm('Are you sure you want to delete this course?')) return;

    try {
      await coursesAPI.delete(id);
      fetchData();
    } catch (error) {
      alert('Error deleting course');
    }
  };

  const handleTogglePublish = async (course) => {
    try {
      await coursesAPI.update(course.id, { published: !course.published });
      fetchData();
    } catch (error) {
      alert('Error updating course');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/academy/login');
  };

  const filteredCourses = courses.filter((course) => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchesQuery =
      !normalizedQuery ||
      course.title.toLowerCase().includes(normalizedQuery) ||
      course.instructor_name?.toLowerCase().includes(normalizedQuery);

    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'published' && course.published) ||
      (statusFilter === 'draft' && !course.published);

    return matchesQuery && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-50 transition-colors duration-300 dark:bg-slate-950">
      <header className="sticky top-0 z-50 border-b border-[#0ABAB5]/10 bg-white/80 backdrop-blur-xl dark:border-[#0ABAB5]/20 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0ABAB5] to-[#00FF7F] shadow-lg shadow-[#0ABAB5]/40">
              <FiZap className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#0ABAB5] dark:text-[#00FF7F]">
                NanoFlows Academy
              </p>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Admin Dashboard
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-sm text-slate-600 dark:text-slate-300 md:block">
              Welcome, <span className="font-semibold text-slate-900 dark:text-white">{user?.name}</span>
            </div>
            <Link
              to="/"
              className="rounded-xl border-2 border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-all hover:border-[#0ABAB5] hover:text-[#0ABAB5] dark:border-slate-700 dark:text-slate-200 dark:hover:border-[#00FF7F] dark:hover:text-[#00FF7F]"
            >
              Main Site
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-slate-200 text-slate-500 transition-all hover:border-red-400 hover:bg-red-50 hover:text-red-500 dark:border-slate-700 dark:text-slate-300 dark:hover:border-red-500 dark:hover:bg-red-500/10"
              title="Log out"
            >
              <FiLogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="relative overflow-hidden rounded-3xl border border-[#0ABAB5]/20 bg-gradient-to-br from-[#0ABAB5] via-[#0ABAB5]/90 to-slate-900 p-8 text-white shadow-2xl shadow-[#0ABAB5]/30 dark:border-[#0ABAB5]/30 dark:from-slate-900 dark:via-slate-900/95 dark:to-slate-950 lg:p-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#00FF7F]/20 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-[#00FF7F]/10 blur-2xl" />
          
          <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur-sm">
                <FiZap className="h-4 w-4 animate-pulse" />
                Admin Command Center
              </div>
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Manage Your Learning Platform
              </h2>
              <p className="text-sm leading-relaxed text-white/90">
                Monitor performance, manage courses, and drive engagement with powerful admin tools built for modern education.
              </p>
            </div>
            <div className="rounded-2xl border border-white/30 bg-white/10 px-6 py-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00FF7F]/20">
                  <FiTrendingUp size={20} className="text-[#00FF7F]" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/70">Growth This Month</p>
                  <p className="text-lg font-bold text-white">+18% Revenue</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="group rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm transition-all hover:scale-105 hover:border-white/40 hover:bg-white/15">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white/80">Total Revenue</span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition-all group-hover:bg-white/20">
                  <FiDollarSign size={20} className="text-white" />
                </div>
              </div>
              <p className="mt-4 text-3xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                ₹{stats.totalRevenue.toLocaleString()}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-[#00FF7F]">All Time Earnings</p>
            </div>

            <div className="group rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm transition-all hover:scale-105 hover:border-white/40 hover:bg-white/15">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white/80">Total Courses</span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition-all group-hover:bg-white/20">
                  <FiBook size={20} className="text-white" />
                </div>
              </div>
              <p className="mt-4 text-3xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {stats.totalCourses}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-[#00FF7F]">Active Programs</p>
            </div>

            <div className="group rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm transition-all hover:scale-105 hover:border-white/40 hover:bg-white/15">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white/80">Enrollments</span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition-all group-hover:bg-white/20">
                  <FiUsers size={20} className="text-white" />
                </div>
              </div>
              <p className="mt-4 text-3xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {stats.totalPurchases}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-[#00FF7F]">Total Students</p>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white/80">Quick Actions</span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <FiPlus size={20} className="text-white" />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <Link
                  to="/academy/admin/create-course"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#0ABAB5] shadow-lg shadow-white/20 transition-all hover:scale-105 hover:shadow-xl"
                >
                  <FiPlus size={16} />
                  Create Course
                </Link>
                <a
                  href="#course-catalog"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-white/40 px-4 py-2.5 text-sm font-bold text-white transition-all hover:border-white hover:bg-white/10"
                >
                  <FiBook size={16} />
                  View Courses
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 space-y-8" id="course-catalog">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  Course Catalog
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Manage curriculum, publishing status, and pricing
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <FiFilter className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-xl border-2 border-slate-200 bg-white pl-9 pr-4 py-2.5 text-sm font-medium text-slate-700 transition-all focus:border-[#0ABAB5] focus:outline-none focus:ring-4 focus:ring-[#0ABAB5]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:focus:border-[#00FF7F]"
                  >
                    <option value="all">All Courses</option>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
                <div className="relative">
                  <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search courses..."
                    className="rounded-xl border-2 border-slate-200 bg-white pl-9 pr-4 py-2.5 text-sm font-medium text-slate-700 transition-all focus:border-[#0ABAB5] focus:outline-none focus:ring-4 focus:ring-[#0ABAB5]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:focus:border-[#00FF7F]"
                  />
                </div>
              </div>
            </div>

            {loading ? (
              <div className="flex min-h-[200px] items-center justify-center text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 animate-spin rounded-full border-4 border-[#0ABAB5]/20 border-t-[#0ABAB5]" />
                  Loading courses...
                </div>
              </div>
            ) : (
              <div className="-mx-6 mt-6 overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-600 dark:bg-slate-900/60 dark:text-slate-300">
                    <tr>
                      <th className="px-6 py-4">Course</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {filteredCourses.map((course) => (
                      <tr key={course.id} className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/40">
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-900 dark:text-white">{course.title}</p>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{course.instructor_name}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            {course.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">₹{course.price}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleTogglePublish(course)}
                            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold transition-all ${
                              course.published
                                ? 'bg-gradient-to-r from-[#0ABAB5] to-[#00FF7F] text-white shadow-lg shadow-[#0ABAB5]/30 hover:shadow-[#0ABAB5]/50'
                                : 'bg-slate-200 text-slate-600 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                            }`}
                          >
                            {course.published ? '✓ Published' : 'Draft'}
                          </button>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="inline-flex items-center gap-3">
                            <Link
                              to={`/academy/admin/edit-course/${course.id}`}
                              className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#0ABAB5]/30 text-[#0ABAB5] transition-all hover:border-[#0ABAB5] hover:bg-[#0ABAB5]/10 dark:text-[#00FF7F] dark:hover:border-[#00FF7F]"
                              title="Edit course"
                            >
                              <FiEdit size={16} />
                            </Link>
                            <button
                              onClick={() => handleDeleteCourse(course.id)}
                              className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-red-200 text-red-500 transition-all hover:border-red-400 hover:bg-red-50 dark:border-red-500/30 dark:text-red-400 dark:hover:border-red-500 dark:hover:bg-red-500/10"
                              title="Delete course"
                            >
                              <FiTrash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {!filteredCourses.length && (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center">
                          <div className="flex flex-col items-center gap-3">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
                              <FiBook className="h-8 w-8 text-slate-400" />
                            </div>
                            <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                              No courses found matching your criteria
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  Recent Enrollments
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Latest student purchases across your courses
                </p>
              </div>
              <Link
                to="/academy/admin"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0ABAB5]/30 px-4 py-2 text-sm font-bold text-[#0ABAB5] transition-all hover:border-[#0ABAB5] hover:bg-[#0ABAB5]/10 dark:text-[#00FF7F] dark:hover:border-[#00FF7F]"
              >
                <FiTrendingUp size={16} />
                View Analytics
              </Link>
            </div>
            <div className="-mx-6 mt-6 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-600 dark:bg-slate-900/60 dark:text-slate-300">
                  <tr>
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Course</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {purchases.slice(0, 8).map((purchase) => (
                    <tr key={purchase.id} className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/40">
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-900 dark:text-white">{purchase.user_name}</p>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{purchase.email}</p>
                      </td>
                      <td className="px-6 py-4 text-slate-700 dark:text-slate-300">{purchase.course_title}</td>
                      <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">₹{purchase.amount}</td>
                      <td className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {new Date(purchase.purchased_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                  {!purchases.length && (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center gap-3">
                          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
                            <FiUsers className="h-8 w-8 text-slate-400" />
                          </div>
                          <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                            No purchases recorded yet
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
