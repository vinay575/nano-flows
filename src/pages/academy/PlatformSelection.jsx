import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { getTheme } from '../../themes/theme';
import { GraduationCap, Brain, LogOut, Sun, Moon, Sparkles, TrendingUp, Users, Award, Cpu, Zap, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const PlatformSelection = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const currentTheme = getTheme(theme);

  const handleLogout = () => {
    logout();
  };

  const platforms = [
    {
      id: 'academy',
      title: 'NanoFlows Academy',
      description: 'Access your personalized learning dashboard, explore courses, and track your progress',
      icon: GraduationCap,
      gradient: theme === 'dark' ? 'from-electric-blue to-electric-green' : 'from-accent-red to-red-500',
      link: user?.role === 'admin' ? '/academy/admin' : '/academy/dashboard',
      features: [
        { icon: TrendingUp, text: 'Track Learning Progress' },
        { icon: Award, text: 'Earn Certificates' },
        { icon: Users, text: 'Collaborative Learning' }
      ],
      accentColor: theme === 'dark' ? 'text-electric-blue' : 'text-accent-red',
      borderColor: theme === 'dark' ? 'border-electric-blue/30' : 'border-accent-red/30',
      hoverColor: theme === 'dark' ? 'hover:border-electric-blue' : 'hover:border-accent-red',
      shadowColor: theme === 'dark' ? 'hover:shadow-electric-blue/30' : 'hover:shadow-accent-red/30'
    },
    {
      id: 'ai-tools',
      title: 'NanoFlows AI Tools',
      description: 'Explore cutting-edge AI tools and technologies to supercharge your productivity',
      icon: Brain,
      gradient: 'from-purple-500 to-pink-500',
      link: '/ai-tools',
      features: [
        { icon: Cpu, text: 'Advanced AI Models' },
        { icon: Zap, text: 'Real-time Processing' },
        { icon: Target, text: 'Smart Automation' }
      ],
      accentColor: 'text-purple-600 dark:text-purple-400',
      borderColor: 'border-purple-500/30',
      hoverColor: 'hover:border-purple-500',
      shadowColor: 'hover:shadow-purple-500/30'
    }
  ];

  return (
    <div className={`relative min-h-screen overflow-hidden ${currentTheme.classes.containerBg} transition-colors duration-300`}>
      {/* Background Gradient Mesh */}
      <div className={`absolute inset-0 ${currentTheme.classes.mesh}`} />
      
      {/* Gradient Blurs */}
      <div className={`absolute right-0 top-0 h-[800px] w-[800px] rounded-full blur-3xl ${theme === 'dark' ? 'bg-electric-blue/10' : 'bg-accent-red/10'}`} />
      <div className={`absolute bottom-0 left-0 h-[700px] w-[700px] rounded-full blur-3xl ${theme === 'dark' ? 'bg-electric-green/10' : 'bg-purple-500/10'}`} />

      {/* Header */}
      <header className={`relative z-10 border-b backdrop-blur-xl ${
        theme === 'dark'
          ? 'border-electric-blue/10 bg-dark-card/80'
          : 'border-slate-200/50 bg-white/80'
      }`}>
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg ${
                theme === 'dark'
                  ? 'from-electric-blue to-electric-green shadow-electric-blue/40'
                  : 'from-accent-red to-red-500 shadow-accent-red/40'
              }`}>
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className={`text-xs font-bold uppercase tracking-[0.25em] ${currentTheme.classes.headingAccent}`}>
                  NanoFlows Platform
                </p>
                <h1 className={`text-xl font-bold ${currentTheme.classes.headingPrimary}`} style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  Welcome, {user?.name}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 backdrop-blur-sm transition-all hover:shadow-lg ${
                  theme === 'dark'
                    ? 'border-electric-blue/30 bg-dark-card/80 hover:border-electric-blue hover:shadow-electric-blue/30'
                    : 'border-accent-red/30 bg-white/80 hover:border-accent-red hover:shadow-accent-red/30'
                }`}
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? (
                  <Sun className="h-5 w-5 text-electric-green" />
                ) : (
                  <Moon className="h-5 w-5 text-accent-red" />
                )}
              </motion.button>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className={`inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-semibold transition-all ${
                  theme === 'dark'
                    ? 'border-slate-700 text-slate-200 hover:border-red-500 hover:bg-red-500/10 hover:text-red-400'
                    : 'border-slate-200 text-slate-700 hover:border-red-400 hover:bg-red-50 hover:text-red-600'
                }`}
              >
                <LogOut size={18} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className={`text-4xl font-bold ${currentTheme.classes.headingPrimary} mb-4`} style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Choose Your Platform
          </h2>
          <p className={`text-lg ${currentTheme.classes.text} max-w-2xl mx-auto`}>
            Select the platform you want to access. You can switch between them anytime.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                to={platform.link}
                className={`group relative block h-full overflow-hidden rounded-3xl border-2 p-8 shadow-xl backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${
                  theme === 'dark'
                    ? `${platform.borderColor} bg-dark-card/95 ${platform.hoverColor} ${platform.shadowColor}`
                    : `${platform.borderColor} bg-white/95 ${platform.hoverColor} ${platform.shadowColor}`
                }`}
              >
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${platform.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-5`} />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${platform.gradient} shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                    <platform.icon className="h-10 w-10 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className={`mb-3 text-2xl font-bold ${currentTheme.classes.headingPrimary}`} style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    {platform.title}
                  </h3>

                  {/* Description */}
                  <p className={`mb-6 ${currentTheme.classes.text}`}>
                    {platform.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    {platform.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${platform.gradient} bg-opacity-10`}>
                          <feature.icon className={`h-4 w-4 ${platform.accentColor}`} />
                        </div>
                        <span className={`text-sm font-medium ${currentTheme.classes.text}`}>
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <div className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${platform.gradient} px-6 py-3 font-bold text-white shadow-lg transition-all duration-300 group-hover:shadow-xl`}>
                    <span>Access Platform</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>

                  {/* Role Badge */}
                  {platform.id === 'academy' && user?.role === 'admin' && (
                    <div className="absolute right-6 top-6">
                      <span className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
                        Admin
                      </span>
                    </div>
                  )}
                </div>

                {/* Decorative Elements */}
                <div className={`absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${platform.gradient} opacity-10 blur-3xl transition-opacity duration-300 group-hover:opacity-20`} />
                <div className={`absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-gradient-to-br ${platform.gradient} opacity-10 blur-3xl transition-opacity duration-300 group-hover:opacity-20`} />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <Link
            to="/"
            className={`inline-flex items-center gap-2 text-sm font-semibold transition ${
              theme === 'dark'
                ? 'text-gray-400 hover:text-electric-green'
                : 'text-slate-600 hover:text-accent-red'
            }`}
          >
            <span>←</span> Back to Main Website
          </Link>
        </motion.div>
      </main>
    </div>
  );
};

export default PlatformSelection;
