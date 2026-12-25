import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import Experience from './pages/Experience.jsx';
import Resume from './pages/Resume.jsx';

const titles = {
  '/': 'Sathvik Valluri',
  '/projects': 'Projects · Sathvik Valluri',
  '/experience': 'Experience · Sathvik Valluri',
  '/resume': 'Resume · Sathvik Valluri',
};

function Pages() {
  const location = useLocation();

  // Each page opens at the top, with its own tab title
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = titles[location.pathname] ?? titles['/'];
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    // "user" turns off movement for visitors who ask their OS for reduced motion
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="aurora" aria-hidden="true"><span className="a1" /><span className="a2" /><span className="a3" /></div>
        <div className="grain" aria-hidden="true" />
        <div className="font-sans antialiased min-h-screen flex flex-col">
          <Header />
          <div className="flex-1"><Pages /></div>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
