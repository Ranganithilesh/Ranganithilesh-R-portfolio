import React, { useState, useEffect } from 'react';
import { Mail, Download, Send, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function HeroSection() {
  const titles = [
    'Aspiring ML Engineer',
    'Data Analyst',
    'Cloud Enthusiast',
  ];

  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const currentFullTitle = titles[titleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayText(currentFullTitle.substring(0, displayText.length + 1));
        setTypingSpeed(80);

        if (displayText === currentFullTitle) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentFullTitle.substring(0, displayText.length - 1));
        setTypingSpeed(40);

        if (displayText === '') {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex]);

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen pt-28 pb-16 flex items-center bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-blue-50/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Target Recruiters Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold tracking-wide shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
              <span>Available for AI / ML & Software Engineering Roles</span>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Hi, I'm <br />
                <span className="text-blue-600 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                  RANGANITHILESH R
                </span>
              </h1>

              {/* Animated Typing Title */}
              <div className="h-10 flex items-center text-xl sm:text-2xl font-bold text-slate-700 tracking-tight">
                <span className="text-slate-500 mr-2 font-mono text-lg">&gt;</span>
                <span className="text-slate-800">{displayText}</span>
                <span className="w-0.5 h-6 bg-blue-600 ml-1 inline-block animate-blink"></span>
              </div>
            </div>

            {/* Professional Introduction */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
              Aspiring Machine Learning Engineer/Data Science Engineer with strong foundations in Python, SQL, and Data Science algorithms. Experienced in building ML models, automating data pipelines, and developing end-to-end applications.
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://github.com/Ranganithilesh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-blue-600 hover:border-blue-300 hover:shadow-md transition-all text-xs font-semibold group"
              >
                <GithubIcon className="w-4 h-4 text-slate-800 group-hover:text-blue-600 transition-colors" />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/ranga-nithilesh-297707258/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-blue-600 hover:border-blue-300 hover:shadow-md transition-all text-xs font-semibold group"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
                <span>LinkedIn</span>
              </a>

              <a
                href="mailto:ranganithilesh2004@gmail.com"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-blue-600 hover:border-blue-300 hover:shadow-md transition-all text-xs font-semibold group"
              >
                <Mail className="w-4 h-4 text-rose-500 group-hover:scale-110 transition-transform" />
                <span>ranganithilesh2004@gmail.com</span>
              </a>
            </div>

            {/* Hero CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="/RANGANITHILESH_R_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-600/25 active:scale-95 transition-all cursor-pointer group"
              >
                <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                <span>View / Download Resume</span>
              </a>

              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white border border-slate-300 hover:border-blue-600 text-slate-800 hover:text-blue-600 font-semibold text-sm shadow-sm hover:shadow-md active:scale-95 transition-all cursor-pointer group"
              >
                <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Key Metrics / Highlights Bar */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
              <div className="glass-card p-3 rounded-2xl border border-slate-200/80 text-center">
                <span className="block text-2xl font-extrabold text-blue-600">2+</span>
                <span className="text-xs text-slate-500 font-medium">Internships</span>
              </div>
              <div className="glass-card p-3 rounded-2xl border border-slate-200/80 text-center">
                <span className="block text-2xl font-extrabold text-blue-600">4+</span>
                <span className="text-xs text-slate-500 font-medium">AI & Web Projects</span>
              </div>
              <div className="glass-card p-3 rounded-2xl border border-slate-200/80 text-center">
                <span className="block text-2xl font-extrabold text-blue-600">3+</span>
                <span className="text-xs text-slate-500 font-medium">Certifications</span>
              </div>
              <div className="glass-card p-3 rounded-2xl border border-slate-200/80 text-center">
                <span className="block text-2xl font-extrabold text-blue-600">1st</span>
                <span className="text-xs text-slate-500 font-medium">Place Awards</span>
              </div>
            </div>
          </div>

          {/* Right Profile Image */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Profile Photo Card */}
            <div className="relative w-full max-w-md">
              {/* Background Gradient Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-3xl blur-2xl opacity-20 transform rotate-3" />
              
              {/* Main Image Container */}
              <div className="relative glass-card rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80">
                <img 
                  src="/profile.jpg" 
                  alt="Ranganithilesh R" 
                  className="w-full h-auto object-cover"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}