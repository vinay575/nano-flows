import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Features from './components/Features';
import CaseStudy from './components/CaseStudy';
import Careers from './components/Careers';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChat from './components/AIChat';
import SocialMediaBar from './components/SocialMediaBar';
import EducationDashboard from './components/EducationDashboard';
import AIToolsShowcase from './components/AIToolsShowcase';
import { PageTransition } from './components/animations';

import Login from './pages/academy/Login';
import Signup from './pages/academy/Signup';
import PlatformSelection from './pages/academy/PlatformSelection';
import ExploreCourses from './pages/academy/ExploreCourses';
import CourseDetails from './pages/academy/CourseDetails';
import UserDashboard from './pages/academy/UserDashboard';
import CoursePlayer from './pages/academy/CoursePlayer';
import AdminDashboard from './pages/academy/AdminDashboard';
import AdminCourseForm from './pages/academy/AdminCourseForm';
import ProtectedRoute from './components/academy/ProtectedRoute';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
          {/* ✅ Main Home Page Route */}
          <Route
            path="/"
            element={
              <PageTransition>
                <div className="relative min-h-screen flex flex-col bg-white dark:bg-dark-bg transition-colors duration-300">
                <Header />
                <SocialMediaBar />
                <Hero />
                <About />
                <Services />
                <Features />
                <CaseStudy />
                <Careers />
                <Contact />
                <Footer />
                <AIChat />
                </div>
              </PageTransition>
            }
          />

          {/* ✅ Education Dashboard Route */}
          <Route
            path="/educationdashboard"
            element={
              <PageTransition>
                <div className="relative min-h-screen flex flex-col bg-white dark:bg-dark-bg transition-colors duration-300">
                  <EducationDashboard />
                </div>
              </PageTransition>
            }
          />

          {/* ✅ AI Tools Showcase Route */}
          <Route
            path="/ai-tools"
            element={
              <PageTransition>
                <div className="relative min-h-screen flex flex-col bg-white dark:bg-dark-bg transition-colors duration-300">
                  <AIToolsShowcase />
                </div>
              </PageTransition>
            }
          />

          {/* ✅ Academy Routes */}
          <Route path="/academy/login" element={<Login />} />
          <Route path="/academy/signup" element={<Signup />} />
          <Route
            path="/academy/platform-selection"
            element={
              <ProtectedRoute>
                <PlatformSelection />
              </ProtectedRoute>
            }
          />
          <Route
            path="/academy/courses"
            element={
              <ProtectedRoute>
                <ExploreCourses />
              </ProtectedRoute>
            }
          />
          <Route
            path="/academy/course/:id"
            element={
              <ProtectedRoute>
                <CourseDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/academy/dashboard"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/academy/player/:id"
            element={
              <ProtectedRoute>
                <CoursePlayer />
              </ProtectedRoute>
            }
          />
          <Route
            path="/academy/admin"
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/academy/admin/create-course"
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminCourseForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/academy/admin/edit-course/:id"
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminCourseForm />
              </ProtectedRoute>
            }
          />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AnimatedRoutes />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
