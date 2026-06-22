import React, { useState, useRef, useEffect } from 'react';

const COMMANDS = {
  help: 'Available: about, skills, experience, projects, education, contact, resume, sudo hire-me, clear',
  about:
    "Aayush Kumar — backend developer, 3rd-year B.Tech IT @ MSIT Delhi.\nBuilds production-grade systems with Java Spring Boot, Kafka & AWS.",
  skills:
    'Languages : Java · JavaScript · Python\nBackend   : Spring Boot · JPA/Hibernate · JWT · Kafka\nDatabase  : MySQL · PostgreSQL\nFrontend  : React · Tailwind\nOther     : AWS · Prometheus · Grafana · Salesforce · Excel',
  experience:
    'Edunet Foundation (AICTE) — AI & ML Intern, Jun-Jul 2025\n> Built an Employee Salary Predictor - 85%+ accuracy.',
  projects:
    '1. AuthService - JWT microservice (Spring Security)\n2. Real-Time Event Tracker - Kafka + Prometheus + Grafana\n3. Train Ticket Booking System - Java CLI app\nscroll down to view all three',
  education:
    'Maharaja Surajmal Institute of Technology\nB.Tech, Information Technology - 2023-2027 - CGPA 8.77',
  contact: 'aayushkumarrathor367@gmail.com - +91 8510972070',
  resume: 'Opening resume in a new tab...',
};

const Terminal = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', content: '--- Aayush_OS v2.0 — booted in 0.3s ---' },
    { type: 'system', content: 'Type "help" to see available commands.' },
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;
    const cmd = raw.toLowerCase();

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    let response;
    if (cmd === 'sudo hire-me') {
      response = 'Access granted. Redirecting to contact section...';
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 400);
    } else if (cmd === 'resume') {
      response = COMMANDS.resume;
      window.open('/resume.pdf', '_blank');
    } else if (COMMANDS[cmd]) {
      response = COMMANDS[cmd];
    } else {
      response = `command not found: ${raw}  (type "help")`;
    }

    setHistory((prev) => [...prev, { type: 'user', content: raw }, { type: 'system', content: response }]);
    setInput('');
  };

  return (
    <div className="bg-black border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-800 bg-zinc-900/60">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
        <span className="ml-2 text-[10px] font-mono text-zinc-500 tracking-widest uppercase">guest@aayush-portfolio: ~</span>
      </div>

      <div ref={scrollRef} className="text-green-500 font-mono p-4 h-64 overflow-y-auto text-[13px] leading-6">
        {history.map((line, i) => (
          <div key={i} className={line.type === 'user' ? 'text-white whitespace-pre-wrap' : 'text-green-400 whitespace-pre-wrap'}>
            {line.type === 'user' ? '> ' : ''}
            {line.content}
          </div>
        ))}
        <form onSubmit={handleCommand} className="flex mt-1">
          <span className="mr-2 text-orange-500">{'>'}</span>
          <input
            className="bg-transparent outline-none flex-1 text-white"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type a command..."
            aria-label="Portfolio terminal command input"
            autoComplete="off"
            spellCheck="false"
          />
        </form>
      </div>
    </div>
  );
};

export default Terminal;
