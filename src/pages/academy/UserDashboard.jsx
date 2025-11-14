import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { purchasesAPI } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { FiPlay, FiLogOut, FiCheckCircle, FiAward, FiTrendingUp, FiBook, FiZap, FiSearch } from 'react-icons/fi';
import RoleBadge from '../../components/academy/RoleBadge';

const UserDashboard = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchPurchases();
  }, []);

  const fetchPurchases = async () => {
    try {
      const response = await purchasesAPI.getUserPurchases();
      setPurchases(response.data.purchases);
    } catch (error) {
      console.error('Error fetching purchases:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/academy/login');
  };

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
                My Learning
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-sm text-slate-600 dark:text-slate-300 md:flex md:items-center md:gap-2">
              Welcome, <span className="font-semibold text-slate-900 dark:text-white">{user?.name}</span>
              {user?.role && <RoleBadge role={user.role} size="sm" />}
            </div>
            <Link
              to="/academy/courses"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0ABAB5]/30 bg-[#0ABAB5]/10 px-4 py-2 text-sm font-semibold text-[#0ABAB5] transition-all hover:border-[#0ABAB5] hover:bg-[#0ABAB5]/20 dark:border-[#00FF7F]/30 dark:bg-[#00FF7F]/10 dark:text-[#00FF7F] dark:hover:border-[#00FF7F]"
            >
              <FiSearch size={16} />
              <span className="hidden sm:inline">Browse Courses</span>
            </Link>
            <Link
              to="/"
              className="rounded-xl border-2 border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-all hover:border-[#0ABAB5] hover:text-[#0ABAB5] dark:border-slate-700 dark:text-slate-200 dark:hover:border-[#00FF7F] dark:hover:text-[#00FF7F]"
            >
              <span className="hidden sm:inline">Main Site</span>
              <span className="sm:hidden">Site</span>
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
          
          <div className="relative z-10 space-y-6">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur-sm">
                <FiZap className="h-4 w-4 animate-pulse" />
                Continue Learning
              </div>
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Pick Up Where You Left Off
              </h2>
              <p className="text-sm leading-relaxed text-white/90">
                Track your progress, earn certifications, and unlock personalized AI-powered recommendations tailored to your learning goals.
              </p>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="group rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-sm transition-all hover:scale-105 hover:border-white/40 hover:bg-white/15">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00FF7F]/20 transition-all group-hover:bg-[#00FF7F]/30">
                    <FiTrendingUp size={18} className="text-[#00FF7F]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-white/70">Learning Streak</p>
                    <p className="text-base font-bold text-white">4 Weeks Active</p>
                  </div>
                </div>
              </div>
              
              <div className="group rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-sm transition-all hover:scale-105 hover:border-white/40 hover:bg-white/15">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00FF7F]/20 transition-all group-hover:bg-[#00FF7F]/30">
                    <FiAward size={18} className="text-[#00FF7F]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-white/70">Certificates</p>
                    <p className="text-base font-bold text-white">{purchases.length} Courses</p>
                  </div>
                </div>
              </div>
              
              <div className="group rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-sm transition-all hover:scale-105 hover:border-white/40 hover:bg-white/15">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00FF7F]/20 transition-all group-hover:bg-[#00FF7F]/30">
                    <FiCheckCircle size={18} className="text-[#00FF7F]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-white/70">Progress</p>
                    <p className="text-base font-bold text-white">68% Complete</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 space-y-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              My Enrolled Courses
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Continue your learning journey and track your progress across all courses
            </p>
          </div>

          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                <div className="h-6 w-6 animate-spin rounded-full border-4 border-[#0ABAB5]/20 border-t-[#0ABAB5]" />
                Loading your courses...
              </div>
            </div>
          ) : purchases.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-xl dark:border-slate-800 dark:bg-slate-900/80">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0ABAB5]/10 to-[#00FF7F]/10">
                <FiBook className="h-10 w-10 text-[#0ABAB5] dark:text-[#00FF7F]" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Start Your Learning Journey
              </h3>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
                You haven't enrolled in any courses yet. Browse our catalog to find AI, development, and innovation tracks curated by experts.
              </p>
              <Link
                to="/academy/courses"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0ABAB5] to-[#00FF7F] px-8 py-3.5 font-bold text-white shadow-2xl shadow-[#0ABAB5]/40 transition-all hover:scale-105 hover:shadow-[#0ABAB5]/60"
              >
                <FiSearch size={18} />
                Explore Courses
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {purchases.map((purchase) => (
                <div
                  key={purchase.id}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900/80"
                >
                  <div className="aspect-video w-full overflow-hidden bg-gradient-to-br from-[#0ABAB5]/20 to-[#00FF7F]/20">
                    {purchase.course_thumbnail ? (
                      <img
                        src={purchase.course_thumbnail}
                        alt={purchase.course_title}
                        className="h-full w-full object-cover transition-transform group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <FiBook className="h-16 w-16 text-[#0ABAB5]/40 dark:text-[#00FF7F]/40" />
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {purchase.course_title}
                    </h3>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Enrolled {new Date(purchase.purchased_at).toLocaleDateString()}
                    </p>
                    
                    <div className="mt-4">
                      <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                        <span className="text-slate-600 dark:text-slate-400">Progress</span>
                        <span className="text-[#0ABAB5] dark:text-[#00FF7F]">35%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div className="h-full w-[35%] rounded-full bg-gradient-to-r from-[#0ABAB5] to-[#00FF7F] transition-all" />
                      </div>
                    </div>
                    
                    <Link
                      to={`/academy/course/${purchase.course_id}/play`}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0ABAB5] to-[#00FF7F] px-4 py-3 font-bold text-white shadow-lg shadow-[#0ABAB5]/30 transition-all hover:scale-105 hover:shadow-[#0ABAB5]/50"
                    >
                      <FiPlay size={18} />
                      Continue Learning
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

export default UserDashboard;
