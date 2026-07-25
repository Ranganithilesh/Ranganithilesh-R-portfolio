import React from 'react';
import { User, Briefcase, GraduationCap, MapPin, BookOpen } from 'lucide-react';

export default function AboutSection() {
  const academicItems = [
    {
      degree: 'Bachelor of Technology',
      field: 'Artificial Intelligence and Data Science',
      institution: 'Sri Krishna College of Engineering and Technology',
      location: 'Coimbatore',
      duration: '2022 – 2026',
      current: true,
    },
    {
      degree: 'Higher Secondary Education',
      field: 'Class XII (HSC)',
      institution: 'Suguna RIP V Matriculation Higher Secondary School',
      location: 'Coimbatore',
      duration: '2021 – 2022',
      current: false,
    },
    {
      degree: 'SSLC',
      field: 'Class X',
      institution: 'Venkatalakshmi Matriculation Higher Secondary School',
      location: 'Coimbatore',
      duration: '2019 – 2020',
      current: false,
    },
  ];

  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ==========================================
            SECTION 1: ABOUT ME & PROFESSIONAL SUMMARY
           ========================================== */}
        <div id="about-me" className="mb-24">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
              <User className="w-3.5 h-3.5 text-blue-600" />
              <span>Who I Am</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              About Me
            </h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
          </div>

          {/* 2 Column Grid for About & Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* CARD 1: ABOUT ME */}
            <div className="glass-card glass-card-hover p-8 rounded-2xl border border-slate-200 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/60 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110" />
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-xs">
                  <User className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">
                  About Me
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                  I am a passionate AI and Machine Learning developer specializing in Artificial Intelligence, Machine Learning, Data Analysis, and Cloud Computing. I enjoy solving real-world problems through intelligent software solutions and continuously expanding my knowledge in modern technologies. I am highly motivated to learn, implement, and optimize AI-driven systems while developing scalable applications that create meaningful impact.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-blue-600">
                <span>Goal: Building Scalable AI Solutions</span>
              </div>
            </div>

            {/* CARD 2: PROFESSIONAL SUMMARY */}
            <div className="glass-card glass-card-hover p-8 rounded-2xl border border-slate-200 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/60 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110" />
              <div>
                <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-xs">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">
                  Professional Summary
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                  Aspiring AI & Machine Learning Engineer with hands-on internship experience in Machine Learning, Data Science, Python, SQL, NLP, Deep Learning, and Cloud technologies. Skilled in building intelligent applications, analyzing data, developing predictive models, and implementing complete machine learning workflows from preprocessing to model evaluation. Passionate about continuous learning, innovation, and applying AI to solve real-world business challenges.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-indigo-600">
                <span>Domain Focus: AI, ML, NLP & Data Science</span>
              </div>
            </div>

          </div>
        </div>

        {/* ==========================================
            SECTION 2: ACADEMIC QUALIFICATIONS
           ========================================== */}
        <div id="education" className="relative">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-3">
              <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
              <span>Academic Background</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Qualifications
            </h2>
            <div className="w-16 h-1 bg-indigo-600 mx-auto mt-4 rounded-full" />
          </div>

          {/* 3 Column Grid for Academic Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {academicItems.map((item, idx) => (
              <div key={idx} className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-200 relative overflow-hidden group">
                {/* Decorative Background Element */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50/50 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110" />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon & Status Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    {item.current && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                        Enrolled
                      </span>
                    )}
                  </div>

                  {/* Duration Badge */}
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md inline-block mb-3 w-fit">
                    {item.duration}
                  </span>

                  {/* Degree Details */}
                  <h3 className="text-lg font-bold text-slate-900 mb-1 tracking-tight">
                    {item.degree}
                  </h3>
                  <p className="text-sm font-medium text-slate-700 mb-4">
                    {item.field}
                  </p>

                  {/* Institution & Location */}
                  <div className="mt-auto pt-4 border-t border-slate-100 space-y-2">
                    <p className="text-xs font-semibold text-slate-800 flex items-start gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                      <span>{item.institution}</span>
                    </p>
                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {item.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}