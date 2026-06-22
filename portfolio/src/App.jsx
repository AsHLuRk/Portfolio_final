import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVanta } from './hooks/useVanta';
import ProjectCard from './components/ProjectCard';
import Terminal from './components/Terminal';
import SectionHeading from './components/SectionHeading';
import { AuthFlowVisual, EventPipelineVisual, BookingTerminalVisual } from './components/ProjectVisuals';
import {
  Mail, Github, Linkedin, Code2, ChevronRight, Phone,
  Download, Clock, Send, CheckCircle2, GraduationCap, Briefcase,
} from 'lucide-react';

const skillGroups = [
  { label: 'Languages', items: ['Java', 'JavaScript', 'Python', 'HTML', 'CSS'] },
  { label: 'Backend', items: ['Spring Boot', 'Spring Security', 'JPA / Hibernate', 'JWT Auth', 'Kafka'] },
  { label: 'Database', items: ['MySQL', 'PostgreSQL'] },
  { label: 'Frontend', items: ['React', 'Tailwind CSS'] },
  { label: 'Cloud & Observability', items: ['AWS', 'Prometheus', 'Grafana', 'Git', 'Postman'] },
  { label: 'Business & Data', items: ['Salesforce Admin', 'Excel (VLOOKUP, Pivot Tables)'] },
];

const featuredProjects = [
  {
    title: 'AuthService',
    description: 'A production-grade JWT authentication microservice — registration, login, and access/refresh token rotation across 3 distinct security layers, with a custom Spring Security filter for stateless, role-based access control.',
    link: 'https://github.com/AsHLuRk',
    tags: ['Spring Boot', 'Spring Security', 'MySQL', 'JWT'],
    visual: <AuthFlowVisual />,
  },
  {
    title: 'Real-Time Event Tracker',
    description: 'A Kafka producer-consumer architecture that ingests live HTTP events from a React frontend, scrapes metrics every 15 seconds via Prometheus, and visualizes click analytics in Grafana — deployed on AWS Lightsail.',
    link: 'https://github.com/AsHLuRk',
    tags: ['Kafka', 'Prometheus', 'Grafana', 'AWS'],
    visual: <EventPipelineVisual />,
  },
  {
    title: 'Train Ticket Booking System',
    description: 'A CLI-based booking system with registration, login, seat selection, cancellation, and history — BCrypt-hashed credentials and Jackson-powered JSON persistence, with zero external database dependency.',
    link: 'https://github.com/AsHLuRk',
    tags: ['Java', 'BCrypt', 'Jackson', 'Stream API'],
    visual: <BookingTerminalVisual />,
  },
];

const otherProjects = [
  {
    title: 'Chainvestor',
    description: 'A Hackhazardz 2025 winning project — a simple blockchain-based investment game.',
    link: 'https://github.com/AsHLuRk/Hackweb3',
    image: '/chainvestor.png',
    tags: ['React', 'Blockchain', 'Monad'],
  },
  {
    title: 'RedTape Landing Page',
    description: 'A modern, eye-catching landing page rebuild for the RedTape brand.',
    link: 'https://redtape-landing-page-ten.vercel.app/',
    image: '/Red.png',
    tags: ['Tailwind', 'React'],
  },
  {
    title: 'Roast My Code',
    description: 'A playful React app that roasts any JavaScript snippet a user pastes in.',
    link: 'https://roast-code.vercel.app/',
    image: '/Roast.png',
    tags: ['React', 'Tailwind'],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const App = () => {
  const vantaRef = useVanta();
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const scrollToSection = (elementRef) => {
    window.scrollTo({ top: elementRef.current.offsetTop - 80, behavior: 'smooth' });
  };

  const handleOpenLink = (url) => window.open(url, '_blank', 'noopener,noreferrer');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'a visitor'}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:aayushkumarrathor367@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div ref={vantaRef} className="min-h-screen w-full bg-[#050505] overflow-x-hidden flex flex-col items-center">
      <div className="relative z-10 w-full text-zinc-300 font-sans selection:bg-orange-500/30">

        <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-orange-400 rounded-xl flex items-center justify-center text-black shadow-[0_0_20px_rgba(234,88,12,0.3)]">
                <Code2 size={24} strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter uppercase">Aayush.</span>
            </div>

            <div className="hidden md:flex gap-10 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-orange-500 transition-all underline-offset-8 hover:underline">Home</button>
              <button onClick={() => scrollToSection(aboutRef)} className="hover:text-orange-500 transition-all underline-offset-8 hover:underline">About</button>
              <button onClick={() => scrollToSection(projectsRef)} className="hover:text-orange-500 transition-all underline-offset-8 hover:underline">Work</button>
              <button onClick={() => scrollToSection(contactRef)} className="hover:text-orange-500 transition-all underline-offset-8 hover:underline">Contact</button>
            </div>

            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-300 border border-zinc-700 px-4 py-2 rounded-full hover:border-orange-500 hover:text-orange-400 transition-colors">
              <Download size={13} /> Resume
            </a>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-6 pt-40 pb-20">

          <header className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-40">
            <motion.div initial="hidden" animate="show" variants={staggerContainer} className="space-y-8">
              <motion.div variants={fadeUp} className="inline-block px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-500 text-xs font-bold tracking-widest uppercase">
                Open to Internships &amp; Full-Time · 2026
              </motion.div>

              <motion.h1 variants={fadeUp} className="text-7xl md:text-9xl font-black text-white leading-[0.85] tracking-tighter">
                HI, I'M <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-yellow-500">
                  AAYUSH KUMAR
                </span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-2xl font-mono text-zinc-500 font-medium tracking-tight uppercase">
                Backend Developer · B.Tech IT, 3rd Year
              </motion.p>

              <motion.p variants={fadeUp} className="text-xl text-zinc-400 max-w-lg leading-relaxed font-light">
                I build production-grade backend systems — event-driven microservices with{' '}
                <span className="text-zinc-200">Kafka</span>, JWT-secured APIs with{' '}
                <span className="text-zinc-200">Spring Security</span>, and observability stacks
                deployed on <span className="text-zinc-200">AWS</span>.
              </motion.p>

              <motion.div variants={fadeUp} className="flex items-center gap-6">
                <button onClick={() => scrollToSection(contactRef)} className="group flex items-center gap-2 px-10 py-4 bg-white text-black font-black rounded-2xl hover:bg-orange-500 hover:text-white transition-all duration-300 transform hover:-translate-y-1">
                  HIRE ME <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="flex items-center gap-5 ml-2 text-zinc-500">
                  <Github onClick={() => handleOpenLink('https://github.com/AsHLuRk')} className="cursor-pointer hover:text-white transition-colors" size={24} />
                  <Linkedin onClick={() => handleOpenLink('https://www.linkedin.com/in/aayush-kumar-161b85290/')} className="cursor-pointer hover:text-white transition-colors" size={24} />
                </div>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative group flex justify-center lg:justify-end">
              <div className="relative z-10 w-full max-w-[450px] aspect-[3/4] rounded-[2.5rem] overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl">
                <img src="/PROFILE.png" alt="Aayush Kumar" className="w-full h-full object-cover object-top scale-105 group-hover:scale-100 transition-transform duration-700" />
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-orange-600/20 blur-[100px] rounded-full animate-pulse" />
            </motion.div>
          </header>

          <section id="about" ref={aboutRef} className="mb-32 scroll-mt-32">
            <SectionHeading index="01" title="About" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }} className="bg-zinc-900/40 p-10 rounded-[2rem] border border-zinc-800 backdrop-blur-2xl flex flex-col">
                <p className="font-mono text-zinc-400 text-lg leading-9">
                  I'm a 3rd-year IT Engineering student who likes understanding systems end-to-end —
                  from the database transaction up to the dashboard that visualizes it. Most of my time
                  goes into building backend services with Spring Boot, wiring up Kafka pipelines, and
                  figuring out why something that worked five minutes ago suddenly doesn't.
                  <br /><br />
                  Outside of backend work, I've dabbled in blockchain prototypes, Salesforce
                  administration, and data analysis in Excel — currently sharpening these skills
                  ahead of the 2026 internship cycle.
                  <br /><br />
                  <span className="text-green-500 font-bold animate-pulse tracking-widest uppercase text-sm">
                    System Initialization Complete
                  </span>
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, delay: 0.1 }}>
                <Terminal />
                <p className="text-zinc-600 text-xs font-mono mt-3 text-center uppercase tracking-widest">
                  try typing "skills" or "sudo hire-me" ↑
                </p>
              </motion.div>
            </div>
          </section>

          <section id="skills" className="mb-32 scroll-mt-32">
            <SectionHeading index="02" title="Skills" />
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillGroups.map((group) => (
                <motion.div key={group.label} variants={fadeUp} className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 hover:border-orange-500/40 transition-colors">
                  <h3 className="text-orange-500 font-mono text-xs uppercase tracking-widest mb-4">{group.label}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="text-xs border border-zinc-700 px-3 py-1.5 rounded-full text-zinc-300 bg-zinc-900/60 font-mono">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>

          <section id="experience" className="mb-32 scroll-mt-32">
            <SectionHeading index="03" title="Experience" />
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }} className="relative pl-10 border-l-2 border-zinc-800">
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-orange-500 shadow-[0_0_20px_rgba(234,88,12,0.5)] flex items-center justify-center">
                <Briefcase size={11} className="text-black" />
              </div>
              <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">June 2025 — July 2025</span>
              <h3 className="text-2xl font-bold text-white mt-2">AI &amp; Machine Learning Intern</h3>
              <p className="text-zinc-500 font-mono text-sm mb-4">Edunet Foundation · AICTE Collaboration</p>
              <p className="text-zinc-400 leading-relaxed max-w-2xl">
                Completed an intensive 6-week AI/ML internship. Built and trained an{' '}
                <span className="text-zinc-200">Employee Salary Predictor</span> — a regression model
                in Python that predicted salaries from performance metrics and experience, achieving
                over <span className="text-orange-400 font-bold">85% prediction accuracy</span> on test data.
              </p>
              <div className="flex items-center gap-3 mt-8 text-zinc-500">
                <GraduationCap size={16} className="text-zinc-600" />
                <span className="font-mono text-xs uppercase tracking-widest">
                  B.Tech, Information Technology · MSIT, New Delhi · 2023–2027 · CGPA 8.77
                </span>
              </div>
            </motion.div>
          </section>

          <section ref={projectsRef} className="mb-20 scroll-mt-32">
            <SectionHeading index="04" title="Featured Work" />
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((p, i) => (
                <motion.div key={i} variants={fadeUp}>
                  <ProjectCard {...p} featured />
                </motion.div>
              ))}
            </motion.div>
          </section>

          <section id="projects" className="mb-40 scroll-mt-32">
            <div className="flex items-center gap-4 mb-10">
              <h3 className="text-sm font-mono uppercase tracking-[0.3em] text-zinc-500">Other Builds</h3>
              <div className="h-[1px] flex-grow bg-gradient-to-r from-zinc-800 to-transparent" />
            </div>
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherProjects.map((p, i) => (
                <motion.div key={i} variants={fadeUp}>
                  <ProjectCard {...p} />
                </motion.div>
              ))}
            </motion.div>
          </section>

          <section id="contact" ref={contactRef} className="scroll-mt-32 bg-zinc-900/20 p-1 bg-gradient-to-br from-zinc-800/50 to-transparent rounded-[3.5rem]">
            <div className="bg-[#050505]/80 p-12 md:p-20 rounded-[3.4rem] backdrop-blur-3xl">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div>
                  <h2 className="text-6xl font-black text-white mb-8 uppercase tracking-tighter">Let's <br />Connect</h2>
                  <p className="text-zinc-500 mb-12 font-mono text-lg italic leading-relaxed">
                    Interested in collaboration, an internship opportunity, or just want to talk system
                    architecture? My terminal — and inbox — are always open.
                  </p>
                  <div className="space-y-6">
                    <a href="mailto:aayushkumarrathor367@gmail.com" className="flex items-center gap-5 text-zinc-300 group cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                        <Mail size={20} />
                      </div>
                      <span className="text-lg">aayushkumarrathor367@gmail.com</span>
                    </a>
                    <a href="tel:+918510972070" className="flex items-center gap-5 text-zinc-300 group cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                        <Phone size={20} />
                      </div>
                      <span className="text-lg">+91 85109 72070</span>
                    </a>
                    <div className="flex items-center gap-5 text-zinc-300">
                      <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center">
                        <Clock size={20} />
                      </div>
                      <span className="text-lg tracking-tight text-zinc-500">Usually replies within 24 hours</span>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <input type="text" name="name" placeholder="NAME" required value={form.name} onChange={handleChange} className="bg-white/5 border border-zinc-800 p-5 rounded-2xl focus:border-orange-500 focus:bg-white/10 transition-all outline-none font-mono text-sm uppercase tracking-widest" />
                    <input type="email" name="email" placeholder="EMAIL" required value={form.email} onChange={handleChange} className="bg-white/5 border border-zinc-800 p-5 rounded-2xl focus:border-orange-500 focus:bg-white/10 transition-all outline-none font-mono text-sm uppercase tracking-widest" />
                  </div>
                  <textarea name="message" placeholder="PROJECT DETAILS / MESSAGE" rows="5" required value={form.message} onChange={handleChange} className="w-full bg-white/5 border border-zinc-800 p-5 rounded-2xl focus:border-orange-500 focus:bg-white/10 transition-all outline-none font-mono text-sm uppercase tracking-widest" />
                  <button type="submit" className="w-full flex items-center justify-center gap-3 bg-orange-600 hover:bg-orange-500 text-white font-black py-6 rounded-2xl transition-all uppercase tracking-[0.3em] shadow-[0_10px_30px_rgba(234,88,12,0.2)]">
                    <AnimatePresence mode="wait">
                      {sent ? (
                        <motion.span key="sent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                          <CheckCircle2 size={18} /> Opening Mail Client
                        </motion.span>
                      ) : (
                        <motion.span key="send" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                          <Send size={18} /> Send Transmission
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </form>
              </div>
            </div>
          </section>

          <footer className="mt-32 text-center border-t border-zinc-900 pt-16 text-zinc-600 font-mono text-[10px] uppercase tracking-[0.5em]">
            Built with React, Vite &amp; Vanta.js // © 2026 Aayush Kumar
          </footer>
        </div>
      </div>
    </div>
  );
};

export default App;
