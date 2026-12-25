import { MotionConfig } from 'framer-motion';
import ProgressBar from './components/ProgressBar.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Intro from './components/Intro.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Resume from './components/Resume.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    // "user" turns off movement for visitors who ask their OS for reduced motion
    <MotionConfig reducedMotion="user">
      <div className="font-sans antialiased">
        <ProgressBar />
        <Header />
        <main id="top">
          <Hero />
          <Intro />
          <Projects />
          <Experience />
          <Resume />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
}
