import React from 'react';
import { ChevronUp, Mail, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-slate-200 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand Info */}
          <div className="text-center md:text-left space-y-1">
            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
              RANGANITHILESH R
            </h3>
            <p className="text-xs font-semibold text-blue-600">
              AI & Machine Learning Engineer • Data Analyst • Cloud Enthusiast
            </p>
            <p className="text-xs text-slate-400">
              © 2026 RANGANITHILESH R. Designed & Developed with React.
            </p>
          </div>

          {/* Quick Links / Socials */}
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
            <a
              href="https://github.com/Ranganithilesh"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition-colors"
            >
              GitHub
            </a>
            <span>•</span>
            <a
              href="https://www.linkedin.com/in/ranga-nithilesh-297707258/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition-colors"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a
              href="mailto:ranganithilesh2004@gmail.com"
              className="hover:text-blue-600 transition-colors"
            >
              Email
            </a>
          </div>

          {/* Back To Top Button */}
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-blue-600 text-slate-600 hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-xs group"
            title="Back to Top"
            aria-label="Back to top"
          >
            <ChevronUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>
      </div>
    </footer>
  );
}
