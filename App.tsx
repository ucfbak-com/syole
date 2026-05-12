import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowUpRight, Menu, X, Star, Monitor, Smartphone, Palette, Zap, Code, ChevronRight, Phone, Moon, Sun, Linkedin, Github, Twitter, ArrowUp, Mail, Send, Home as HomeIcon } from 'lucide-react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import Lenis from '@studio-freight/lenis';
import logo from './assets/téléchargement.png';


// Theme Context
const ThemeContext = createContext<{ isDark: boolean; toggleTheme: () => void } | undefined>(undefined);

function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}

// Back to Top Button
function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) setIsVisible(true);
      else setIsVisible(false);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-[9998] w-12 h-12 rounded-full bg-[#CC0000] text-white flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg"
        >
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// Contact Form Component
function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const { isDark } = useTheme();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const response = await fetch('https://formspree.io/f/xwvyaygy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className={`w-full px-4 py-3 rounded border transition-colors duration-300 ${
            isDark
              ? 'bg-dark text-white border-white/20 focus:border-[#CC0000]'
              : 'bg-white text-dark border-dark/20 focus:border-[#CC0000]'
          } focus:outline-none`}
        />
      </div>
      <div>
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className={`w-full px-4 py-3 rounded border transition-colors duration-300 ${
            isDark
              ? 'bg-dark text-white border-white/20 focus:border-[#CC0000]'
              : 'bg-white text-dark border-dark/20 focus:border-[#CC0000]'
          } focus:outline-none`}
        />
      </div>
      <div>
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className={`w-full px-4 py-3 rounded border transition-colors duration-300 resize-none ${
            isDark
              ? 'bg-dark text-white border-white/20 focus:border-[#CC0000]'
              : 'bg-white text-dark border-dark/20 focus:border-[#CC0000]'
          } focus:outline-none`}
        />
      </div>
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-[#CC0000] text-white py-3 rounded font-semibold hover:bg-[#BB0000] transition-colors duration-300 disabled:opacity-50"
      >
        {status === 'loading' ? 'Sending...' : status === 'success' ? '✓ Message Sent!' : 'Send Message'}
      </button>
      {status === 'error' && <p className={`text-red-500 text-sm ${isDark ? 'text-red-400' : ''}`}>Failed to send. Please try again.</p>}
    </form>
  );
}

// Newsletter Form
function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const { isDark } = useTheme();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
   try {
  const response = await fetch('https://formspree.io/f/xwvyaygy', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });

  if (response.ok) {
    setStatus('success');
    setEmail('');
  } else {
    setStatus('error');
  }
} catch (err) {
  setStatus('error');
}
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className={`flex-1 px-4 py-3 rounded border transition-colors duration-300 ${
          isDark
            ? 'bg-dark text-white border-white/20'
            : 'bg-white text-dark border-dark/20'
        } focus:outline-none focus:border-[#CC0000]`}
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="bg-[#CC0000] text-white px-6 py-3 rounded hover:bg-[#BB0000] transition-colors duration-300 disabled:opacity-50"
      >
        {status === 'success' ? '✓' : <Send size={18} />}
      </button>
    </form>
  );
}

// Smooth Scroll to Section
function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}


function Preloader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<'counting' | 'hiding_text' | 'splitting' | 'done'>('counting');

  useEffect(() => {
    const duration = 3000;
    let animationFrameId: number;
    let startTime: number | null = null;

    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const elapsed = time - startTime;
      let t = elapsed / duration;
      if (t > 1) t = 1;

      const easedProgress = t < 0.5 ? 2*t*t : -1+(4-2*t)*t;
      const currentCount = Math.floor(easedProgress * 100);
      setCount(currentCount);

      if (elapsed < duration) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(100);
        setTimeout(() => setPhase('hiding_text'), 500);
        setTimeout(() => setPhase('splitting'), 1000);
        setTimeout(() => {
          setPhase('done');
          onComplete();
        }, 2000);
      }
    };
    animationFrameId = requestAnimationFrame(animate);
    
    // Disable scrolling
    document.body.style.overflow = 'hidden';

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <div className="fixed inset-0 z-[9999999] pointer-events-none flex flex-col items-center justify-center bg-[#0A0A0A]">
      {/* Top progress bar */}
      <div 
        className="absolute top-0 left-0 h-1 bg-[#CC0000] z-[10000000] transition-all duration-100 ease-out"
        style={{ width: `${count}%` }}
      />
      
      {/* Background halves for split effect */}
      <div 
        className="absolute top-0 left-0 w-full h-1/2 bg-[#0A0A0A] origin-top transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{ transform: phase === 'splitting' ? 'translateY(-120%)' : 'translateY(0)' }}
      />
      <div 
        className="absolute bottom-0 left-0 w-full h-1/2 bg-[#0A0A0A] origin-bottom transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{ transform: phase === 'splitting' ? 'translateY(120%)' : 'translateY(0)' }}
      />
      
      {/* Counter Content */}
      <div 
        className={`relative z-10 flex flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform ${
          (phase === 'hiding_text' || phase === 'splitting') ? 'translate-y-[-100px] opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="text-white font-black text-[20vw] md:text-[15vw] leading-none flex items-baseline tracking-tight">
          <span>{count}</span>
          <span className="text-[12vw] md:text-[9vw] ml-2 font-bold">%</span>
        </div>
      </div>

      {/* Brand text */}
      <div className={`absolute bottom-8 left-8 text-white text-xs md:text-sm uppercase tracking-widest font-bold z-20 transition-opacity duration-700 ${(phase === 'hiding_text' || phase === 'splitting') ? 'opacity-0' : 'opacity-100'}`}>
        SYOLE TECH
      </div>
      
      {/* Loading indicator */}
      <div className={`absolute bottom-8 right-8 text-white text-xs md:text-sm font-mono z-20 flex items-center gap-3 transition-opacity duration-700 ${(phase === 'hiding_text' || phase === 'splitting') ? 'opacity-0' : 'opacity-60'}`}>
        <span>Loading</span>
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  );
}

// Lazy Image Component
function LazyImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && imgRef.current) {
          imgRef.current.src = src;
          imgRef.current.onload = () => setIsLoaded(true);
        }
      },
      { threshold: 0.1 }
    );
    
    if (imgRef.current) observer.observe(imgRef.current);
    return () => observer.disconnect();
  }, [src]);

  return (
    <img
      ref={imgRef}
      alt={alt}
      className={`${className} transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      data-src={src}
    />
  );
}

// 404 Not Found Page
function NotFound() {
  const navigate = useNavigate();
  const { isDark } = useTheme();

  useEffect(() => {
    // Disable scroll on 404 page temporarily
    document.body.style.overflow = 'auto';
  }, []);

  return (
    <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
      isDark
        ? 'bg-dark text-white'
        : 'bg-white text-dark'
    }`}>
      <CustomCursor />
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* 404 Number */}
          <div className="relative overflow-hidden">
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[150px] md:text-[250px] font-display font-black leading-none tracking-tighter"
            >
              <span className="bg-gradient-to-r from-[#CC0000] to-[#FF5555] bg-clip-text text-transparent">
                404
              </span>
            </motion.div>
          </div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-6xl font-display font-bold leading-tight"
          >
            Page Not Found
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={`text-xl md:text-2xl font-light max-w-2xl mx-auto ${
              isDark ? 'text-white/70' : 'text-dark/70'
            }`}
          >
            Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
          </motion.p>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`text-lg font-mono tracking-widest ${isDark ? 'text-white/40' : 'text-dark/40'}`}
          >
            Error Code: 404 Not Found
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-6 justify-center pt-8"
          >
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center justify-center gap-3 bg-[#CC0000] hover:bg-[#BB0000] text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 group"
            >
              <HomeIcon size={20} />
              Go Back Home
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => {
                navigate('/');
                // Scroll to contact after navigation
                setTimeout(() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className={`inline-flex items-center justify-center gap-3 border-2 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 group ${
                isDark
                  ? 'border-white/20 text-white hover:bg-white/5'
                  : 'border-dark/20 text-dark hover:bg-dark/5'
              }`}
            >
              <Mail size={20} />
              Contact Us
            </button>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className={`pt-12 border-t ${isDark ? 'border-white/10' : 'border-dark/10'}`}
          >
            <p className={`text-sm font-mono tracking-widest ${isDark ? 'text-white/40' : 'text-dark/40'}`}>
              // Error 404 – Lost in the digital void
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#CC0000] rounded-full blur-[150px]"
        />
      </div>
    </div>
  );
}

function GlobalScrollUI({ activeSection }: { activeSection: string }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const { isDark } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 right-0 w-[2px] h-screen bg-transparent z-[9999] pointer-events-none hidden md:block">
        <div 
          className="w-full bg-[#CC0000]"
          style={{ height: `${scrollProgress * 100}vh` }}
        />
      </div>
      <div className={`fixed left-6 top-1/2 -translate-y-1/2 z-[9999] pointer-events-none hidden xl:flex items-center -rotate-90 origin-left mix-blend-difference`}>
         <span 
           key={activeSection}
           className={`font-mono text-sm tracking-widest font-bold uppercase transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
             isDark ? 'text-white' : 'text-dark'
           }`}
           style={{ animation: 'wipe-reveal 0.7s cubic-bezier(0.76, 0, 0.24, 1) forwards' }}
         >
           // {activeSection}
         </span>
      </div>
    </>
  );
}

export default function AppWrapper() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved ? JSON.parse(saved) : true;
    }
    return true;
  });

  useEffect(() => {
    localStorage.setItem('theme', JSON.stringify(isDark));
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <BrowserRouter>
      <ThemeContext.Provider value={{ isDark, toggleTheme }}>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ThemeContext.Provider>
    </BrowserRouter>
  );
}

function App() {
  const [appLoaded, setAppLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState('HERO');
  const { isDark } = useTheme();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      infinite: false,
    });
    
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Set meta tags for SEO
    document.title = 'Syole Tech - Creative Digital Solutions & Development';
    const metaTags = [
      { name: 'description', content: 'Premium UI/UX design, frontend development, AI solutions, and motion design. Transform your ideas into extraordinary digital experiences.' },
      { name: 'keywords', content: 'UI/UX Design, Frontend Development, AI, Motion Design, Web Development, Creative Studio' },
      { name: 'og:title', content: 'Syole Tech - Creative Digital Solutions' },
      { name: 'og:description', content: 'We create exceptional digital experiences through design and development.' },
      { name: 'og:image', content: './assets/téléchargement.png' },
    ];

    metaTags.forEach(tag => {
      const meta = document.createElement('meta');
      Object.entries(tag).forEach(([key, value]) => {
        meta.setAttribute(key, value);
      });
      document.head.appendChild(meta);
    });
  }, []);

  return (
    <div className={`min-h-screen selection:bg-[#CC0000] selection:text-white transition-colors duration-800 ${
      isDark
        ? 'bg-dark text-white'
        : 'bg-white text-dark'
    } ${appLoaded ? 'opacity-100' : 'opacity-0 h-screen overflow-hidden'}`}>
      {!appLoaded && <Preloader onComplete={() => setAppLoaded(true)} />}
      <CustomCursor />
      <GlobalScrollUI activeSection={activeSection} />
      <Navbar loaded={appLoaded} />
      
      <main>
        <Hero loaded={appLoaded} />
        <MarqueeBanner text="AVAILABLE FOR NEW OPPORTUNITIES — LET'S CREATE SOMETHING EXTRAORDINARY — " />
        <About />
        <Services />
        <PinnedProjects />
        <Works />
        <Stats />
      </main>

      <Footer />
      <BackToTopButton />
    </div>
  );
}

function Navbar({ loaded }: { loaded: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Home', id: 'hero' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Works', id: 'works' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        scrolled 
          ? isDark 
            ? 'bg-dark/95 backdrop-blur-lg border-b border-white/10 py-4'
            : 'bg-white/95 backdrop-blur-lg border-b border-dark/10 py-4'
          : 'bg-transparent py-6'
      }`}
      style={{ transform: loaded ? 'translateY(0)' : 'translateY(-100%)' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <button 
          onClick={() => scrollToSection('hero')}
          className="flex items-center relative z-10 transition-transform hover:scale-105 interactive"
        >
          <img
            src={logo}
            alt="Syole Tech"
            className={`h-12 md:h-14 w-auto object-contain transition-all duration-300 ${!isDark ? 'filter brightness-0' : ''}`}
          />
        </button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {links.map((link) => (
              <button 
                key={link.id} 
                onClick={() => scrollToSection(link.id)}
                className={`text-sm font-medium transition-colors flex items-center gap-1 ${
                  isDark 
                    ? 'text-white/80 hover:text-white'
                    : 'text-dark/80 hover:text-dark'
                }`}
              >
                {link.name} {link.name === 'Services' && <ChevronRight size={14} className="rotate-90" />}

              </button>
            ))}
          </div>
          
          <div className={`flex items-center gap-6 border-l transition-colors duration-300 pl-6 ${
            isDark ? 'border-white/20' : 'border-dark/20'
          }`}>
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors duration-300 ${
                isDark
                  ? 'bg-white/10 hover:bg-white/20 text-yellow-400'
                  : 'bg-dark/10 hover:bg-dark/20 text-dark'
              }`}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <a 
              href="tel:+212665873828" 
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                isDark
                  ? 'text-white/90 hover:text-primary'
                  : 'text-dark/90 hover:text-primary'
              }`}
            >
              <Phone size={16} className="text-primary" /> +212 665873828
            </a>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-[#CC0000] hover:bg-[#BB0000] text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300"
            >
              Get Started
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center gap-4 relative z-10">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors duration-300 ${
              isDark
                ? 'bg-white/10 hover:bg-white/20 text-yellow-400'
                : 'bg-dark/10 hover:bg-dark/20 text-dark'
            }`}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button 
            className={`relative z-10 ${isDark ? 'text-white' : 'text-dark'}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`absolute top-full left-0 right-0 border-b transition-colors duration-300 p-6 lg:hidden shadow-xl ${
              isDark
                ? 'bg-dark-surface border-white/10'
                : 'bg-white border-dark/10'
            }`}
          >
            <div className="flex flex-col gap-6">
              {links.map((link) => (
                <button 
                  key={link.id} 
                  onClick={() => {
                    scrollToSection(link.id);
                    setIsOpen(false);
                  }}
                  className={`text-lg font-display font-medium transition-colors border-b pb-4 ${
                    isDark
                      ? 'text-white/90 hover:text-primary border-white/5'
                      : 'text-dark/90 hover:text-primary border-dark/5'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-4 flex flex-col gap-4">
                <a href="tel:+212665873828" className={`flex items-center gap-2 transition-colors ${
                  isDark
                    ? 'text-white hover:text-primary'
                    : 'text-dark hover:text-primary'
                }`}>
                  <Phone size={18} className="text-primary" /> +212 665873828
                </a>
                <button 
                  onClick={() => {
                    scrollToSection('contact');
                    setIsOpen(false);
                  }} 
                  className="bg-[#CC0000] hover:bg-[#BB0000] text-white text-center px-6 py-3 rounded-full font-medium w-full transition-colors duration-300"
                >
                  Get Started
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function HeroImage({ loaded, scrollY }: { loaded: boolean, scrollY: number }) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const headRef = useRef<HTMLDivElement>(null);
  const isDesktop = typeof window !== 'undefined' && window.innerWidth > 1024;
  const isTablet = typeof window !== 'undefined' && window.innerWidth >= 768;

  useEffect(() => {
    if (!isDesktop) return;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const centerX = innerWidth / 2;
      const centerY = innerHeight / 2;
      targetY = ((e.clientX - centerX) / centerX) * 8;
      targetX = ((e.clientY - centerY) / centerY) * -5;
    };

    const updateRotation = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      setRotation({ x: currentX, y: currentY });
      animationFrameId = requestAnimationFrame(updateRotation);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animationFrameId = requestAnimationFrame(updateRotation);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDesktop]);

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, delay, ease: [0.76, 0, 0.24, 1] as any },
    }),
  };

  const floatAnim = (yOffset: number, duration: number) => ({
    animate: { y: [0, yOffset, 0] },
    transition: { repeat: Infinity, duration, ease: 'easeInOut' as const },
  });

  return (
    <div
      ref={headRef}
      className="w-full md:w-[70%] lg:w-[65%] flex justify-center lg:justify-end items-center will-change-transform z-20 mb-12 md:mb-0"
      style={{
        transformStyle: 'preserve-3d',
        transform: `translateY(${isTablet ? scrollY * -0.05 : 0}px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        opacity: loaded ? 1 : 0,
        transition: 'opacity 1.2s cubic-bezier(0.76,0,0.24,1) 0.6s',
      }}
    >
      <div className="relative w-full max-w-[560px] h-[420px] lg:h-[500px] select-none">

        {/* Red glow orb */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.55, 0.85, 0.55] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(204,0,0,0.22) 0%, transparent 70%)' }}
        />

        {/* Card 1 — UI Design (top-left, tilted left) */}
        <motion.div
          custom={0.7}
          variants={cardVariants}
          initial="hidden"
          animate={loaded ? 'visible' : 'hidden'}
          className="absolute top-[30px] left-[10px] lg:left-[20px]"
        >
          <motion.div
            {...floatAnim(-10, 4)}
            className="w-[170px] lg:w-[190px] bg-[#141414] border border-white/10 rounded-2xl p-4 shadow-2xl"
            style={{ transform: 'rotate(-6deg)' }}
            whileHover={{ scale: 1.04, transition: { duration: 0.25 } }}
          >
            <div className="w-8 h-8 rounded-lg bg-[#1e1e1e] border border-white/10 flex items-center justify-center mb-3">
              <Palette size={16} className="text-[#CC0000]" />
            </div>
            <p className="text-white text-xs font-bold uppercase tracking-widest mb-1">UI Design</p>
            <p className="text-white/40 text-[10px] mb-3">Brand & Visual</p>
            <div className="h-[3px] w-full rounded-full bg-white/5 overflow-hidden">
              <motion.div
                animate={{ width: ['40%', '85%', '40%'] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="h-full bg-[#CC0000] rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Card 2 — Stats (center, featured, slightly tilted right) */}
        <motion.div
          custom={0.9}
          variants={cardVariants}
          initial="hidden"
          animate={loaded ? 'visible' : 'hidden'}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            {...floatAnim(-8, 4.5)}
            className="w-[160px] lg:w-[175px] bg-[#141414] border border-[#CC0000]/60 rounded-2xl p-4 shadow-2xl"
            style={{ transform: 'rotate(3deg)' }}
            whileHover={{ scale: 1.06, transition: { duration: 0.25 } }}
          >
            <div className="w-8 h-8 rounded-lg bg-[#CC0000]/10 border border-[#CC0000]/30 flex items-center justify-center mb-3">
              <Zap size={16} className="text-[#CC0000]" />
            </div>
            <p className="text-[#CC0000] text-[10px] font-bold uppercase tracking-widest mb-2">Projects Done</p>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-white text-3xl font-black leading-none">120</span>
              <span className="text-[#CC0000] text-lg font-bold">+</span>
            </div>
            <p className="text-white/30 text-[10px] uppercase tracking-wider">Clients Worldwide</p>
            <div className="mt-3 h-[3px] w-full rounded-full bg-white/5 overflow-hidden">
              <div className="h-full w-[90%] bg-[#CC0000] rounded-full" />
            </div>
          </motion.div>
        </motion.div>

        {/* Card 3 — Web Dev (bottom-right, tilted right) */}
        <motion.div
          custom={1.1}
          variants={cardVariants}
          initial="hidden"
          animate={loaded ? 'visible' : 'hidden'}
          className="absolute bottom-[30px] right-[10px] lg:right-[20px]"
        >
          <motion.div
            {...floatAnim(-12, 5)}
            className="w-[165px] lg:w-[185px] bg-[#141414] border border-white/10 rounded-2xl p-4 shadow-2xl"
            style={{ transform: 'rotate(5deg)' }}
            whileHover={{ scale: 1.04, transition: { duration: 0.25 } }}
          >
            <div className="w-8 h-8 rounded-lg bg-[#1e1e1e] border border-white/10 flex items-center justify-center mb-3">
              <Code size={16} className="text-[#CC0000]" />
            </div>
            <p className="text-white text-xs font-bold uppercase tracking-widest mb-1">Web Dev</p>
            <p className="text-white/40 text-[10px] mb-3">React · Next.js</p>
            <div className="h-[3px] w-full rounded-full bg-white/5 overflow-hidden">
              <motion.div
                animate={{ width: ['55%', '80%', '55%'] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
                className="h-full bg-[#CC0000] rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* EST badge */}
        <motion.div
          custom={1.3}
          variants={cardVariants}
          initial="hidden"
          animate={loaded ? 'visible' : 'hidden'}
          className="absolute bottom-2 left-1/2 -translate-x-1/2"
        >
          <span className="text-[10px] text-[#CC0000] border border-[#CC0000]/50 rounded-full px-3 py-1 font-bold tracking-[0.15em] uppercase whitespace-nowrap">
            EST. 2026
          </span>
        </motion.div>

      </div>
    </div>
  );
}

function Hero({ loaded }: { loaded: boolean }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let animationFrameId: number;
    const handleScroll = () => {
      animationFrameId = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const height = typeof window !== 'undefined' ? window.innerHeight : 1000;
  const opacity = height > 0 ? Math.max(0, 1 - (scrollY / (height * 1.5))) : 1;
  const scale = 1 + scrollY * 0.0003;

  return (
    <section className="relative min-h-screen bg-dark flex items-center pt-24 pb-12 overflow-hidden text-white w-full" style={{ opacity }}>
      {/* Expanding background */}
      <div 
        className="absolute inset-0 bg-[#0A0A0A] z-0 will-change-transform"
        style={{ transform: `scale(${scale})` }}
      >
        <div className="absolute top-0 right-0 w-[80%] h-full opacity-30 select-none pointer-events-none">
           <svg viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full object-cover">
              <path d="M100 0C100 200 400 300 400 800" stroke="#333" strokeWidth="20" strokeLinecap="round" className="blur-[2px]"/>
              <path d="M150 0C150 300 500 400 500 800" stroke="#222" strokeWidth="40" strokeLinecap="round" className="blur-[4px]"/>
              <path d="M50 0C50 150 300 250 300 800" stroke="#444" strokeWidth="15" strokeLinecap="round" className="blur-[1px]"/>
           </svg>
        </div>
      </div>
      
      {/* Subtle Dark Overlay to ensure contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-transparent z-0" />
      
      <div className="max-w-[1600px] w-full mx-auto px-6 md:px-12 relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between h-full pt-24 md:pt-0">
        
        {/* Left Column: Text */}
        <div className="w-full lg:w-[40%] flex flex-col items-start pt-10 md:pt-0 will-change-transform z-30" style={{ transform: `translateY(${scrollY * -0.5}px)` }}>
          <div className="overflow-hidden">
            <h1 
              className="text-6xl sm:text-7xl md:text-8xl lg:text-[120px] font-display font-light leading-[0.9] tracking-tight mb-4 text-white transition-opacity duration-1000"
              style={{ opacity: loaded ? 1 : 0 }}
            >
              CREATIVE <br/>
              <span className="text-primary font-medium tracking-tighter">TEAM</span>
            </h1>
          </div>
          
          <div className="flex flex-col md:flex-row items-start gap-8 mt-12 w-full max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex-shrink-0"
            >
              <div className="text-5xl font-mono font-bold text-primary mb-1">5.0</div>
              <div className="flex gap-1 mb-2">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-[#20d783] fill-[#20d783]" />)}
              </div>
              <div className="text-xs text-white/70 max-w-[120px] leading-snug font-medium">
                We are 5 stars team based on our projects
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex-1"
            >
              <p className="text-base text-white/70 leading-relaxed font-light">
                We are a creative Team that specializes in providing high-quality design and Websites Apps and more .
              </p>
            </motion.div>
          </div>

          {/* Explore More Circle */}
          <motion.div 
             initial={{ opacity: 0, scale: 0 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1, delay: 0.6, type: 'spring' }}
             className="mt-16 relative w-32 h-32 flex items-center justify-center rounded-full border border-white/10 cursor-pointer group"
          >
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
              className="absolute inset-0 w-full h-full text-xs font-mono tracking-widest text-white/50 uppercase"
            >
               <svg viewBox="0 0 100 100" className="w-full h-full fill-current overflow-visible">
                 <path id="curve" d="M 50 10 A 40 40 0 1 1 49.9 10" fill="transparent" />
                 <text width="500">
                   <textPath href="#curve" startOffset="0%" className="text-[11px]">
                     EXPLORE MORE - EXPLORE MORE -
                   </textPath>
                 </text>
               </svg>
            </motion.div>
            <div className="w-10 h-10 bg-transparent flex items-center justify-center transform group-hover:scale-110 transition-transform">
              <ArrowUpRight size={20} className="text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </motion.div>
        </div>

        {/* Right Column: Image */}
        <HeroImage loaded={loaded} scrollY={scrollY} />
      </div>
    </section>
  );
}

function MarqueeBanner({ text }: { text: string }) {
  return (
    <div className="w-full bg-primary py-4 overflow-hidden my-0">
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex font-display font-bold text-white text-2xl tracking-widest uppercase"
        >
          <span className="mr-8">{text}</span>
          <span className="mr-8">{text}</span>
          <span className="mr-8">{text}</span>
          <span className="mr-8">{text}</span>
        </motion.div>
      </div>
    </div>
  );
}

function useIntersection(threshold = 0) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef<any>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        observer.disconnect();
      }
    }, { threshold });
    
    if (ref.current) observer.observe(ref.current);
    
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isIntersecting] as const;
}

function WordFadeText({ text, isVisible }: { text: string; isVisible: boolean }) {
  return (
    <div className="flex flex-wrap gap-x-[0.25em] gap-y-1">
      {text.split(' ').map((word, i) => (
        <span 
          key={i} 
          className="transition-opacity duration-700 ease-out inline-block"
          style={{ 
            opacity: isVisible ? 1 : 0.2, 
            transitionDelay: `${i * 40 + 300}ms` 
          }}
        >
          {word}
        </span>
      ))}
    </div>
  );
}

function About() {
  const [b1Ref, b1Vis] = useIntersection(0.2);
  const [b2Ref, b2Vis] = useIntersection(0.2);
  const [b3Ref, b3Vis] = useIntersection(0.2);
  
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let animationFrameId: number;
    const handleScroll = () => {
      animationFrameId = requestAnimationFrame(() => setScrollY(window.scrollY));
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const values = [
    { id: '01', title: 'PRECISION', desc: 'Every pixel and interaction is obsessively refined. We believe in getting the small details right.' },
    { id: '02', title: 'INNOVA', desc: 'Pushing boundaries is our baseline. We adopt cutting-edge tools to deliver modern solutions.' },
    { id: '03', title: 'SPEED', desc: 'Agility meets excellence. We build fast without sacrificing stability or architectural integrity.' },
    { id: '04', title: 'IMPACT', desc: 'Design must drive results. We focus on creating meaningful outcomes for your business.' },
  ];

  return (
    <div id="about" className="relative z-10 w-full flex flex-col">
      {/* BLOCK 1: STATEMENT */}
      <section ref={b1Ref} className="bg-[#0A0A0A] text-white py-32 px-6 md:px-12 w-full flex flex-col items-center">
        <div className="max-w-[1400px] w-full">
          <h2 className="text-[11px] font-mono tracking-widest text-[#CC0000] mb-12 uppercase font-bold">
            <ScrambleText text="// 02 — ABOUT US" isVisible={b1Vis} />
          </h2>
          
          <div className="flex flex-wrap text-[clamp(48px,7vw,100px)] font-[900] leading-[0.95] uppercase font-display tracking-tight">
            {["WE", "BUILD", "THINGS", "THAT"].map((word, i) => (
              <span key={i} className="overflow-hidden inline-block mr-[0.25em]">
                <span 
                  className="inline-block transition-transform duration-[1000ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform"
                  style={{ 
                    transform: b1Vis ? 'translateY(0%)' : 'translateY(110%)',
                    transitionDelay: `${i * 80}ms`
                  }}
                >
                  {word}
                </span>
              </span>
            ))}
            <span className="overflow-hidden inline-block text-[#CC0000]">
              <span 
                className="inline-block transition-transform duration-[1000ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform"
                style={{ 
                  transform: b1Vis ? 'translateY(0%)' : 'translateY(110%)',
                  transitionDelay: `${4 * 80}ms`
                }}
              >
                MATTER.
              </span>
            </span>
          </div>
          
          <div 
            className="w-full h-[2px] bg-[#CC0000] mt-16 mb-16 origin-left transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)]"
            style={{ transform: b1Vis ? 'scaleX(1)' : 'scaleX(0)' }}
          />

          <div className="grid md:grid-cols-2 gap-12 text-sm md:text-base font-medium opacity-65 leading-relaxed">
            <div 
              className="transition-all duration-1000"
              style={{ opacity: b1Vis ? 1 : 0, transform: b1Vis ? 'translateY(0)' : 'translateY(30px)' }}
            >
              Syole Tech is Transforming Digital Visions into Exceptional Solutions. At SyOle, we are more than just a web and application development group we are innovative technology partners dedicated to bringing your digital aspirations to life. 
            </div>
            <div 
              className="transition-all duration-1000 delay-200"
               style={{ opacity: b1Vis ? 1 : 0, transform: b1Vis ? 'translateY(0)' : 'translateY(30px)' }}
            >
              We build applications that are fast, responsive, and optimized for the best user experience. We focus on efficient code, optimized assets, and modern technologies to ensure speed and reliability.
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 2: SPLIT LAYOUT */}
      <section ref={b2Ref} className="bg-[#111111] text-white py-24 md:py-32 px-6 md:px-12 w-full overflow-hidden relative">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-16 md:gap-24 relative">
          
          {/* Left Side: Image */}
          <div className="w-full md:w-[55%] relative">
            <div className="aspect-[4/5] rounded-xl overflow-hidden relative group">
              <div 
                className="absolute inset-0 bg-[#CC0000] origin-right z-20 transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform"
                style={{ transform: b2Vis ? 'scaleX(0)' : 'scaleX(1)' }}
              />
              <div className="absolute inset-0 w-full h-full will-change-transform" style={{ transform: `translateY(${Math.max(-100, Math.min(100, (scrollY - (b2Ref.current?.offsetTop || 0)) * 0.4))}px)` }}>
                <img 
                  src="https://i.pinimg.com/1200x/6a/b7/6a/6ab76a0fca2fc55ab618fcbae43ddd6d.jpg" 
                  alt="technology picture" 
                  className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.76,0,0.24,1)] grayscale hover:grayscale-0"
                  style={{ transform: b2Vis ? 'scale(1)' : 'scale(1.2)' }}
                />
              </div>
              
              {/* Rotating Badge */}
              <div className="absolute bottom-6 left-6 z-30 w-24 h-24 bg-[#CC0000] rounded-full flex items-center justify-center pointer-events-none animate-[spin_20s_linear_infinite]">
                <span className="text-white text-[10px] font-bold tracking-widest text-center leading-tight">
                  EST.<br/>2024
                </span>
              </div>
            </div>
          </div>

          {/* Right Side: Text Context */}
          <div className="w-full md:w-[45%]">
            <div className="md:sticky md:top-[20vh]">
              <div 
                className="text-[#CC0000] text-[12px] uppercase tracking-[0.3em] font-bold mb-6 transition-opacity duration-1000"
                 style={{ opacity: b2Vis ? 1 : 0 }}
              >
                Who We Are
              </div>
              
              <MaskWordReveal 
                text="A team obsessed with craft, code, and impact."
                isVisible={b2Vis}
                className="text-[36px] md:text-[44px] font-display font-bold leading-[1.1] mb-8 text-white"
              />

              <div className="text-base md:text-lg text-white/65 font-medium leading-relaxed mb-16 space-y-4">
                 <WordFadeText 
                   text="We believe in the power of deliberate design. Every line of code, every motion curve, every typographical choice is meticulously calibrated to elicit a visceral response from your users. We don't compromise." 
                   isVisible={b2Vis} 
                 />
              </div>

              {/* Stats Row */}
              <div className="flex items-start gap-8 md:gap-12">
                 <div className="flex flex-col relative w-full">
                   <div className="flex justify-between divide-x divide-[#CC0000]/30 w-full">
                     <div className="px-4 first:pl-0 flex-1 transition-opacity duration-1000" style={{ opacity: b2Vis ? 1 : 0, transitionDelay: '150ms' }}>
                       <div className="text-4xl md:text-5xl font-display font-bold text-[#CC0000] mb-2 leading-none">
                         <Counter target="50" isVisible={b2Vis} />+
                       </div>
                       <div className="text-[12px] text-white/60 uppercase font-bold tracking-wider">Projects Done</div>
                     </div>
                     <div className="px-4 flex-1 transition-opacity duration-1000" style={{ opacity: b2Vis ? 1 : 0, transitionDelay: '300ms' }}>
                       <div className="text-4xl md:text-5xl font-display font-bold text-[#CC0000] mb-2 leading-none">
                         <Counter target="3" isVisible={b2Vis} />+
                       </div>
                       <div className="text-[12px] text-white/60 uppercase font-bold tracking-wider">Years Exp.</div>
                     </div>
                     <div className="px-4 pr-0 flex-1 transition-opacity duration-1000" style={{ opacity: b2Vis ? 1 : 0, transitionDelay: '450ms' }}>
                       <div className="text-4xl md:text-5xl font-display font-bold text-[#CC0000] mb-2 leading-none">
                         <Counter target="100" isVisible={b2Vis} />%
                       </div>
                       <div className="text-[12px] text-white/60 uppercase font-bold tracking-wider">Client Focus</div>
                     </div>
                   </div>
                 </div>
              </div>

              {/* CTA Link */}
              <div className="mt-16 transition-opacity duration-1000 delay-[700ms]" style={{ opacity: b2Vis ? 1 : 0 }}>
                <a href="#work" className="group inline-flex items-center text-white font-bold uppercase tracking-widest text-[13px] interactive">
                  <span className="relative overflow-hidden pb-1">
                    See Our Work
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-white origin-left transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                  </span>
                  <ArrowRight size={16} className="ml-2 transform transition-transform duration-300 group-hover:translate-x-2" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 3: VALUES / DNA STRIP */}
      <section ref={b3Ref} className="bg-white text-dark py-24 w-full relative">
        {/* Red grid pattern background layer */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.4]"
          style={{
            backgroundImage: `linear-gradient(rgba(204,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(204,0,0,0.04) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <div 
              key={i} 
              className="group flex flex-col relative bg-transparent hover:bg-white transition-all duration-300 p-8 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] will-change-transform rounded-xl border border-transparent hover:border-black/5"
              style={{
                opacity: b3Vis ? 1 : 0,
                transform: b3Vis ? 'translateY(0)' : 'translateY(60px)',
                transition: `all 0.8s cubic-bezier(0.76,0,0.24,1) ${i * 100}ms`
              }}
            >
              <div className="text-[60px] font-display font-bold leading-none text-gray-200 mb-6 transition-colors group-hover:text-[#CC0000]/10">
                {v.id}
              </div>
              <h3 className="text-[28px] md:text-[32px] font-display font-black uppercase text-black mb-4 transition-colors duration-300 group-hover:text-[#CC0000]">
                {v.title}
              </h3>
              <p className="text-gray-500 font-medium leading-relaxed mb-6 flex-1">
                {v.desc}
              </p>
              
              <div 
                className="w-full h-[2px] bg-gray-200 mt-auto origin-left transition-transform duration-700 ease-out group-hover:bg-[#CC0000]/30"
                style={{ transform: b3Vis ? 'scaleX(1)' : 'scaleX(0)', transitionDelay: `${i * 100 + 400}ms` }}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const services = [
    { id: '01', title: 'UI/UX Design', tools: ['Figma', 'Sketch', 'Protopie', 'Framer'], desc: 'Crafting intuitive interfaces that users love, backed by rigorous testing and striking aesthetics.', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80' },
    { id: '02', title: 'Frontend Dev', tools: ['React', 'Next.js', 'Tailwind', 'TypeScript'], desc: 'Building fast, responsive, and robust applications using modern web technologies.', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80' },
    { id: '03', title: 'AI dev', tools: ['Automation', 'python', 'Machine Learning'], desc: 'We engineer AI systems that think, adapt, and deliver. At Syole Tech, AI development means building production-ready solutions — from model integration to full autonomous agents — that solve real problems and scale with your business.', image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?w=800&q=80' },
    { id: '04', title: 'Motion & 3D', tools: ['After Effects', 'Cinema 4D', 'Spline'], desc: 'Adding life to interactions with purposeful animations and immersive 3D experiences.', image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&q=80' },
  ];



  const marqueeItems = [
    "UI/UX Design", "Frontend Dev", "Cyber security", "Motion Design", "3D Design", "Machine Learning", "AI Dev", "Web Apps"
  ];
  const duplicatedMarquee = [...marqueeItems, ...marqueeItems];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-32 relative bg-[#0A0A0A] text-white overflow-hidden">
      
      {/* Background Breathing Gradient */}
      <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-[#CC0000] rounded-full blur-[150px] pointer-events-none animate-breathe mix-blend-screen z-0 opacity-0" />

      {/* Layer 1: Infinite Marquee Ticker */}
      <div className="w-full bg-[#CC0000] py-4 md:py-6 overflow-hidden flex flex-col gap-2 pause-on-hover transform -rotate-2 scale-105 z-10 relative shadow-2xl mb-16 md:mb-32">
        {/* Top row (left) */}
        <div className="flex whitespace-nowrap animate-marquee-left">
          <div className="flex items-center gap-8 px-4">
            {duplicatedMarquee.map((item, idx) => (
              <div key={`m1-${idx}`} className="flex items-center gap-8">
                <span className="text-white text-xl md:text-3xl font-bold uppercase tracking-[0.2em]">{item}</span>
                <span className="text-white text-md">◆</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Bottom row (right) */}
        <div className="flex whitespace-nowrap animate-marquee-right">
          <div className="flex items-center gap-8 px-4">
            {duplicatedMarquee.map((item, idx) => (
               <div key={`m2-${idx}`} className="flex items-center gap-8">
                 <span className="text-white text-xl md:text-3xl font-bold uppercase tracking-[0.2em]">{item}</span>
                 <span className="text-white text-md">◆</span>
               </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-20">
        
        {/* Header with Animation */}
        <div className="mb-20">
          <div className="flex flex-wrap overflow-hidden pt-2 mb-4">
            {"MY EXPERTISE".split(' ').map((word, wIdx) => (
               <span 
                 key={wIdx} 
                 className={`text-5xl sm:text-6xl md:text-[80px] lg:text-[100px] font-display font-black leading-none tracking-tighter inline-block mr-4 reveal-word ${isVisible ? 'is-visible' : ''}`}
                 style={{ '--delay': `${wIdx * 120}ms` } as React.CSSProperties}
               >
                 {word}
               </span>
            ))}
          </div>
          <div className="h-8">
            <p 
              className={`text-lg md:text-xl text-white/60 font-mono flex items-center typewriter-text ${isVisible ? 'is-visible' : ''}`}
              style={{ '--delay': '500ms' } as React.CSSProperties}
            >
              Pushing boundaries in digital product creation.
            </p>
          </div>
        </div>

        {/* Layer 2: Accordion Expertise List */}
        <div className="flex flex-col w-full border-t border-white/10 mb-20 md:mb-32">
          {services.map((service, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className={`group/acc relative flex flex-col w-full border-b border-white/10 cursor-pointer overflow-hidden transition-all duration-700 reveal-row ${isVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${400 + (idx * 80)}ms` }}
                onClick={() => toggleAccordion(idx)}
              >
                {/* Closed State Header */}
                <div className="flex items-center justify-between py-6 md:py-12 px-4 z-10 transition-colors duration-500 hover:bg-black/20">
                   <div className="flex items-center gap-6 md:gap-12 pointer-events-none w-full max-w-[80%]">
                     <span className="text-[#CC0000] font-mono text-lg md:text-xl font-bold tracking-widest">{service.id}</span>
                     <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-black uppercase text-white hover-skew-text truncate md:whitespace-normal">
                       {service.title}
                     </h3>
                   </div>
                   <div className="pointer-events-none text-white/50 text-3xl md:text-4xl font-light transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-white/10 group-hover/acc:border-white/30 group-hover/acc:text-white shrink-0" style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}>
                     +
                   </div>
                </div>

                {/* Expanded State Content */}
                <div className={`accordion-content w-full ${isOpen ? 'open' : ''}`}>
                   <div className="accordion-inner">
                     <div className="pb-12 px-4 pt-4 flex flex-col lg:flex-row gap-8 lg:gap-24 opacity-0 transition-opacity duration-700 delay-200" style={{ opacity: isOpen ? 1 : 0 }}>
                       <div className="flex-1">
                         <p className="text-lg md:text-2xl text-white/70 leading-relaxed mb-8 max-w-2xl font-light">
                           {service.desc}
                         </p>
                         <div className="flex flex-wrap gap-2 md:gap-3">
                           {service.tools.map((tool, tIdx) => (
                             <span key={tIdx} className="px-3 md:px-4 py-1.5 md:py-2 border border-white/20 rounded-full text-xs md:text-sm font-mono tracking-wider text-white">
                               {tool}
                             </span>
                           ))}
                         </div>
                       </div>
                       <div className="w-full lg:w-1/3 aspect-[4/3] rounded-xl overflow-hidden relative border border-white/10 mt-6 lg:mt-0">
                         <div className="absolute inset-0 bg-dark/20 z-10" />
                         <img src={service.image} alt={service.title} className="w-full h-full object-cover grayscale opacity-80 mix-blend-lighten hover:grayscale-0 hover:scale-105 hover:opacity-100 transition-all duration-700" />
                       </div>
                     </div>
                   </div>
                </div>

                {/* Animated underline when open */}
                <div className="acc-underline" />
              </div>
            );
          })}
        </div>



      </div>
    </section>
  );
}

function MaskWordReveal({ text, isVisible, className = "" }: { text: string; isVisible: boolean; className?: string }) {
  const words = text.split(' ');
  return (
    <div className={`flex flex-wrap ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="overflow-hidden inline-block mr-[0.25em]">
           <span 
             className="inline-block transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform"
             style={{ 
               transform: isVisible ? 'translateY(0%)' : 'translateY(110%)',
               transitionDelay: `${i * 60}ms`
             }}
           >
             {word}
           </span>
        </span>
      ))}
    </div>
  );
}

function ScrambleText({ text, isVisible }: { text: string; isVisible: boolean }) {
  const [displayText, setDisplayText] = useState(text);
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  useEffect(() => {
    if (!isVisible) return;
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(text.split('').map((letter, index) => {
        if(index < iteration || letter === ' ') {
          return text[index];
        }
        return letters[Math.floor(Math.random() * 36)];
      }).join(''));

      if(iteration >= text.length){ 
        clearInterval(interval);
      }
      iteration += 1 / 3;
    }, 30);
    return () => clearInterval(interval);
  }, [isVisible, text]);

  return <>{displayText}</>;
}

// Project Preview Modal Component
function ProjectPreview({ project, onClose }: { project: { id: string; title: string; cat: string; image: string; livePreviewUrl: string } | null; onClose: () => void }) {
  const { isDark } = useTheme();
  
  if (!project) return null;

  const handleBackgroundClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBackgroundClick}
          className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-dark rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-white/10"
          >
            {/* Header with Close Button */}
            <div className="flex items-center justify-between p-6 md:p-8 border-b border-white/10 bg-[#0A0A0A]">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-black text-white mb-2">
                  {project.title}
                </h2>
                <p className="text-white/60 text-sm md:text-base font-mono uppercase tracking-widest">
                  {project.cat}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-3 rounded-full hover:bg-white/10 transition-colors duration-300"
              >
                <X size={24} className="text-white" />
              </button>
            </div>

            {/* Preview Content */}
            <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
              {/* Project Image */}
              <div className="aspect-video w-full overflow-hidden bg-[#0A0A0A] border-b border-white/10">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Project Details */}
              <div className="p-6 md:p-8 space-y-8">
                {/* Project Info Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-sm font-mono uppercase tracking-widest text-[#CC0000] mb-3 font-bold">
                      Project ID
                    </h3>
                    <p className="text-white text-lg font-medium">
                      {project.id}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-mono uppercase tracking-widest text-[#CC0000] mb-3 font-bold">
                      Category
                    </h3>
                    <p className="text-white text-lg font-medium">
                      {project.cat}
                    </p>
                  </div>
                </div>

                {/* Live Preview Section */}
                <div className="border-t border-white/10 pt-8">
                  <h3 className="text-sm font-mono uppercase tracking-widest text-[#CC0000] mb-6 font-bold">
                    View Live
                  </h3>
                  <a
                    href={project.livePreviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-[#CC0000] hover:bg-[#BB0000] text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 group"
                  >
                    <span>Open Live Preview</span>
                    <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
                </div>

                {/* Additional Info */}
                <div className="border-t border-white/10 pt-8 pb-4">
                  <p className="text-white/60 text-sm">
                    Click the button above to view the live preview of this project in a new window.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PinnedProjects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let animationFrameId: number;
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const maxScroll = containerRef.current.scrollHeight - window.innerHeight;
        const currentScroll = -rect.top;
        if (currentScroll >= 0 && currentScroll <= maxScroll) {
          setScrollProgress(maxScroll > 0 ? currentScroll / maxScroll : 0);
        } else if (currentScroll < 0) {
          setScrollProgress(0);
        } else {
          setScrollProgress(1);
        }
      }
      animationFrameId = requestAnimationFrame(handleScroll);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const featured = [
    { id: '01', title: 'ZAID', image: 'https://image-optimizer.cyberriskalliance.com/unsafe/768x0/https://files.cyberriskalliance.com/wp-content/uploads/2025/11/AdobeStock_958680229-scaled.jpeg' },
    { id: '02', title: 'ZAKARIA', image: 'https://chibene.com/wp-content/uploads/2021/09/Programmation-9.png' },
    { id: '03', title: 'ABDO', image: 'https://www.uctoday.com/wp-content/uploads/2025/11/Shadow-AI-in-HR-UC-Today-News.jpg' },
  ];

  return (
    <section className="h-[400vh] relative bg-dark border-t border-white/10" ref={containerRef}>
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        {/* Progress bar */}
        <div className="absolute top-0 left-0 h-1 bg-[#CC0000] z-50 transition-all duration-75 ease-out" style={{ width: `${scrollProgress * 100}%` }} />
        
        {/* Horizontal moving area */}
        <div 
          className="flex h-full will-change-transform"
          style={{ transform: `translateX(${-scrollProgress * 200}vw)`, width: '300vw' }}
        >
          {featured.map((proj, idx) => (
             <div key={idx} className="w-[100vw] h-full flex flex-col items-center justify-center p-6 md:p-24 relative overflow-hidden group">
                 {/* Image Reveal Wipe */}
                 <div className="relative w-full md:w-3/4 aspect-[16/9] md:h-[70vh] overflow-hidden rounded-xl bg-[#0A0A0A] interactive" data-cursor="drag">
                    <div 
                      className="absolute inset-0 bg-[#CC0000] origin-right z-10 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]"
                      style={{ transform: scrollProgress > ((idx - 0.5) / 2) ? 'scaleX(0)' : 'scaleX(1)' }}
                    />
                    <img 
                      src={proj.image} 
                      className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.76,0,0.24,1)] grayscale group-hover:grayscale-0 interactive"
                      style={{ transform: scrollProgress > ((idx - 0.5) / 2) ? 'scale(1)' : 'scale(1.3)' }}
                      alt={proj.title} 
                    />
                 </div>
                 
                 <div className="absolute bottom-12 left-6 md:bottom-24 md:left-24 z-20 pointer-events-none text-white overflow-hidden">
                   <h2 className="text-7xl md:text-[180px] font-display font-black leading-none tracking-tighter mix-blend-difference drop-shadow-2xl">
                     {proj.title}
                   </h2>
                 </div>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Works() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);
  
  const projects = [
    { id: '01', title: 'Spylt Website', cat: 'Landing Page', image: 'https://assets.awwwards.com/awards/element/2025/01/679b865be098e623723898.png', livePreviewUrl: 'https://spylt-coffee-can.netlify.app' },
    { id: '02', title: 'Pia Portfolio', cat: 'Portfolio', image: 'https://media.slidesgo.com/storage/56823481/responsive-images/0-web-designer-portfolio___media_library_original_1600_900.jpg', livePreviewUrl: 'https://zaids-top-notch-site-f7ce75.webflow.io/' },
    { id: '03', title: 'Encryptor Syole', cat: 'Encrypto', image: 'https://image-optimizer.cyberriskalliance.com/unsafe/768x0/https://files.cyberriskalliance.com/wp-content/uploads/2025/06/060925_data_security.jpg', livePreviewUrl: 'https://syole-enc.netlify.app/' },
    { id: '04', title: 'Syole Portfolio', cat: 'Portfolio', image: 'https://assets.awwwards.com/awards/element/2025/01/679b865be098e623723898.png', livePreviewUrl: 'https://syole-portfolio.netlify.app/' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleRowMouseMove = (e: React.MouseEvent, idx: number) => {
    if (hoveredIndex !== idx) return;
    const row = e.currentTarget as HTMLElement;
    const rect = row.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const distanceX = e.clientX - centerX;
    const maxShift = 15;
    const shift = (distanceX / (rect.width / 2)) * maxShift;
    
    const titleEl = row.querySelector('.project-title') as HTMLElement;
    if (titleEl) {
      titleEl.style.transform = `translateX(${shift}px) scaleX(1.02)`;
    }
  };

  const handleRowMouseLeave = (e: React.MouseEvent) => {
    setHoveredIndex(null);
    const row = e.currentTarget as HTMLElement;
    const titleEl = row.querySelector('.project-title') as HTMLElement;
    if (titleEl) {
      titleEl.style.transform = `translateX(0px) scaleX(1)`;
    }
  };

  return (
    <section id="works" ref={sectionRef} className="py-32 bg-dark text-white relative overflow-hidden">
      {/* Floating Image Container (Desktop Only) */}
      <div 
        className="hidden md:block fixed pointer-events-none z-[9999] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] w-[350px] h-[450px] shadow-2xl"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          transform: 'translate(40px, -50%)',
          clipPath: hoveredIndex !== null ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)'
        }}
      >
        {projects.map((proj, idx) => (
          <img 
            key={idx}
            src={proj.image}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${hoveredIndex === idx ? 'opacity-100' : 'opacity-0'}`}
            alt={proj.title}
          />
        ))}
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-20 overflow-hidden">
          <h2 className="text-sm font-mono tracking-widest text-[#CC0000] mb-6 uppercase font-bold flex items-center gap-2">
            <span className="w-8 h-[2px] bg-[#CC0000]"></span> <ScrambleText text="Portfolio" isVisible={isVisible} />
          </h2>
          <MaskWordReveal 
             text="SELECTED WORKS" 
             isVisible={isVisible} 
             className="text-5xl sm:text-6xl md:text-[100px] lg:text-[120px] font-display font-black leading-none tracking-tighter"
          />
        </div>

        {/* Editorial List */}
        <div className="flex flex-col w-full group/list border-t border-white/15">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={handleRowMouseLeave}
              onMouseMove={(e) => handleRowMouseMove(e, idx)}
              onClick={() => setSelectedProject(project)}
              className={`relative flex flex-col md:flex-row items-start md:items-center justify-between w-full py-12 md:py-16 px-4 cursor-pointer transition-colors duration-500 ease-out border-b border-white/10 reveal-row ${isVisible ? 'is-visible' : ''} hover:bg-[#CC0000]/10 overflow-hidden group/row group-hover/list:[&:not(:hover)]:opacity-30`}
              style={{ transitionDelay: `${200 + (idx * 150)}ms` }}
            >
               
               {/* Left: Number + Arrow */}
               <div className="flex items-center gap-6 w-full md:w-auto mb-4 md:mb-0 z-10 pointer-events-none">
                  <span className="text-primary font-mono text-xl md:text-2xl font-bold tracking-widest w-12">
                     <Counter target={project.id} isVisible={isVisible} />
                  </span>
                  <ArrowRight size={24} className="text-primary opacity-0 -translate-x-8 group-hover/row:opacity-100 group-hover/row:translate-x-0 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] hidden md:block" />
               </div>

               {/* Center: Title */}
               <div className="flex-1 max-w-4xl z-10 w-full md:text-center md:absolute md:left-1/2 md:-translate-x-1/2 pointer-events-none">
                  <h3 className="project-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black uppercase tracking-tight text-white transition-transform duration-300 ease-out origin-center">
                     {project.title}
                  </h3>
               </div>

               {/* Right: Category + Mobile Arrow */}
               <div className="flex items-center justify-between w-full md:w-auto mt-4 md:mt-0 z-10 pointer-events-none">
                  <span className="border border-white/30 text-white/80 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-sm group-hover/row:border-primary group-hover/row:text-white transition-colors duration-300">
                    {project.cat}
                  </span>
                  <ArrowRight size={20} className="text-primary md:hidden ml-4" />
               </div>
               
               {/* Divider line animation */}
               <div className={`absolute bottom-0 left-0 w-full h-[1px] bg-white/20 reveal-divider ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: `${400 + (idx * 150)}ms` }}></div>
            </div>
          ))}
        </div>

        {/* Project Preview Modal */}
        <ProjectPreview project={selectedProject} onClose={() => setSelectedProject(null)} />
        
      </div>
    </section>
  );
}

function Counter({ target, isVisible }: { target: string, isVisible: boolean }) {
  const [count, setCount] = useState(0);
  const targetNum = parseInt(target, 10);
  
  useEffect(() => {
    if (!isVisible) return;
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= targetNum) clearInterval(interval);
    }, 800 / targetNum); // Animate over 800ms
    
    return () => clearInterval(interval);
  }, [isVisible, targetNum]);
  
  return <>{count.toString().padStart(2, '0')}</>;
}

function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden bg-[#0A0A0A] text-white border-y border-white/10">
       <div className={`max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
         <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
            <div className="p-4 md:p-8 flex flex-col">
              <div className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-2 text-[#CC0000]">
                 <Counter target="50" isVisible={isVisible} />+
              </div>
              <h3 className="text-xs md:text-sm font-bold uppercase tracking-wider text-white/50">Awards Won</h3>
            </div>
            
            <div className="p-4 md:p-8 flex flex-col pl-8 md:pl-12">
              <div className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-2 text-white">
                 <Counter target="24" isVisible={isVisible} />
              </div>
              <h3 className="text-xs md:text-sm font-bold uppercase tracking-wider text-white/50">Countries</h3>
            </div>

            <div className="p-4 md:p-8 flex flex-col pl-8 md:pl-12">
              <div className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-2 text-[#CC0000]">
                 <Counter target="98" isVisible={isVisible} />%
              </div>
              <h3 className="text-xs md:text-sm font-bold uppercase tracking-wider text-white/50">Retention</h3>
            </div>
            
            <div className="p-4 md:p-8 flex flex-col pl-8 md:pl-12">
              <div className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-2 text-white">
                 <Counter target="10" isVisible={isVisible} />x
              </div>
              <h3 className="text-xs md:text-sm font-bold uppercase tracking-wider text-white/50">Growth Avg.</h3>
            </div>
         </div>
       </div>
    </section>
  );
}

function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-white text-dark">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
         <div className="flex flex-col justify-between items-start mb-20 border-b border-black/10 pb-8">
           <div className="overflow-hidden">
             <h2 className="text-sm font-mono tracking-widest text-[#CC0000] mb-4 uppercase font-bold">
               <ScrambleText text="Feedback" isVisible={isVisible} />
             </h2>
             <MaskWordReveal 
                text="Client Voices." 
                isVisible={isVisible} 
                className="text-5xl md:text-7xl font-display font-bold tracking-tight"
             />
           </div>
         </div>

         <div className="grid md:grid-cols-2 gap-12">
            {[1, 2].map((i, idx) => (
              <div 
                key={i} 
                className="p-8 md:p-10 bg-gray-50 rounded-3xl border border-black/5 hover:border-[#CC0000]/30 transition-colors group shadow-sm will-change-transform"
                style={{ 
                  opacity: isVisible ? 1 : 0, 
                  transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                  transition: `all 0.8s cubic-bezier(0.76, 0, 0.24, 1) ${idx * 0.2}s`
                }}
              >
                <div className="text-4xl text-[#CC0000] mb-6 font-serif leading-none">"</div>
                <p className="text-xl md:text-2xl font-light leading-relaxed mb-10">
                  {i === 1 
                    ? "Working with the team transformed our entire digital presence. Strategy, execution, and aesthetics were all dialed to eleven. Highly recommended for any ambitious brand."
                    : "The level of polish and technical expertise exceeded our highest expectations. They didn't just build a website; they built a revenue engine for our business."}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-dark rounded-full overflow-hidden shrink-0">
                     <img src={`https://i.pravatar.cc/150?u=a042581f4e29026704d${i}`} alt="Avatar" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  </div>
                  <div>
                    <div className="font-bold text-lg">{i === 1 ? "Sarah Jenkins" : "Michael Chen"}</div>
                    <div className="text-sm text-dark/50 font-mono tracking-wide">{i === 1 ? "CEO, Nexus Tech" : "Founder, Aura"}</div>
                  </div>
                </div>
              </div>
            ))}
         </div>
      </div>
    </section>
  );
}

function Footer() {
  const [offsetY, setOffsetY] = useState(0);
  const footerRef = useRef<HTMLElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    let animationFrameId: number;
    const handleScroll = () => {
      if (footerRef.current) {
        const rect = footerRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          const scrolledPast = window.innerHeight - rect.top;
          setOffsetY(scrolledPast * 0.15);
        }
      }
      animationFrameId = requestAnimationFrame(handleScroll);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/syol-for-buisness-365602354/', icon: Linkedin },
    { name: 'GitHub', url: 'https://github.com/devl19', icon: Github },
    { name: 'Twitter', url: 'https://x.com/ait_dv5165', icon: Twitter },
  ];

  return (
    <footer id="contact" ref={footerRef} className={`pt-32 pb-[24vw] relative border-t transition-colors duration-300 overflow-hidden z-20 ${
      isDark
        ? 'bg-[#0A0A0A] text-white border-white/10'
        : 'bg-white text-dark border-dark/10'
    }`}>
       <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             {/* Contact Form */}
             <div>
               <div className="overflow-hidden mb-8">
                 <h2 className={`text-5xl sm:text-6xl md:text-[90px] font-display font-light leading-[0.9] tracking-tighter will-change-transform ${
                   isDark ? 'text-white' : 'text-dark'
                 }`}>
                   LET'S <br/> <span className="font-bold text-[#CC0000]">WORK.</span>
                 </h2>
               </div>
               <p className={`text-lg mb-8 max-w-sm font-light ${isDark ? 'text-white/70' : 'text-dark/70'}`}>
                 Get in touch with us and let's create something amazing together.
               </p>
               <ContactForm />
             </div>

             {/* Newsletter & Links */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:pl-20">
                {/* Newsletter */}
                <div>
                  <h4 className={`text-sm font-mono uppercase tracking-widest mb-6 font-bold ${
                    isDark ? 'text-white/40' : 'text-dark/40'
                  }`}>
                    Newsletter
                  </h4>
                  <p className={`text-sm mb-6 ${isDark ? 'text-white/60' : 'text-dark/60'}`}>
                    Stay updated with our latest projects and insights.
                  </p>
                  <NewsletterForm />
                </div>

                {/* Social Links */}
                <div>
                  <h4 className={`text-sm font-mono uppercase tracking-widest mb-8 font-bold ${
                    isDark ? 'text-white/40' : 'text-dark/40'
                  }`}>
                    Connect
                  </h4>
                  <div className="flex flex-col gap-4">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a 
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center gap-3 group interactive transition-colors ${
                            isDark
                              ? 'text-white/80 hover:text-[#CC0000]'
                              : 'text-dark/80 hover:text-[#CC0000]'
                          }`}
                        >
                          <Icon size={20} />
                          <span className="text-sm font-medium">{social.name}</span>
                          <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Info */}
                <div>
                  <h4 className={`text-sm font-mono uppercase tracking-widest mb-8 font-bold ${
                    isDark ? 'text-white/40' : 'text-dark/40'
                  }`}>
                    Contact Info
                  </h4>
                  <ul className={`space-y-3 text-sm ${isDark ? 'text-white/60' : 'text-dark/60'}`}>
                    <li>
                      <a href="mailto:syole.tech.gmail.com" className={`hover:text-[#CC0000] transition-colors ${isDark ? 'text-white/80' : 'text-dark/80'}`}>
                        syole.tech.gmail.com
                      </a>
                    </li>
                    <li>
                      <a href="tel:+212665873828" className={`hover:text-[#CC0000] transition-colors ${isDark ? 'text-white/80' : 'text-dark/80'}`}>
                        +212 665 873 828
                      </a>
                    </li>
                    <li className="pt-2">Tanger, Morocco</li>
                  </ul>
                </div>
             </div>
          </div>

          {/* Footer Bottom */}
          <div className={`flex flex-col md:flex-row items-center justify-between pt-8 border-t transition-colors duration-300 text-sm font-medium ${
            isDark ? 'border-white/10 text-white/40' : 'border-dark/10 text-dark/40'
          }`}>
            <p className="text-center md:text-left mb-4 md:mb-0">© {new Date().getFullYear()} Syole Tech. All rights reserved.</p>
            <div className="flex items-center justify-center gap-8">
               <a href="#" className={`hover:text-[#CC0000] transition-colors interactive ${isDark ? 'hover:text-[#CC0000]' : ''}`}>Privacy</a>
               <a href="#" className={`hover:text-[#CC0000] transition-colors interactive ${isDark ? 'hover:text-[#CC0000]' : ''}`}>Terms</a>
            </div>
          </div>
       </div>

       {/* Massive background text */}
       <div className="absolute bottom-0 left-0 w-full flex justify-center pointer-events-none select-none overflow-hidden h-auto origin-bottom will-change-transform">
         <h1 
           className={`text-[20vw] font-display font-black leading-[0.75] tracking-tighter whitespace-nowrap flex transition-colors duration-300 ${
             isDark ? 'text-white/5' : 'text-dark/5'
           }`}
           style={{ transform: `translateY(${Math.max(0, 100 - offsetY * 0.8)}px)` }}
         >
           SYOLE 
         </h1>
       </div>
    </footer>
  );
}
