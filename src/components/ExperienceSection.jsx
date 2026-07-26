import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Sparkles, Code2, Database, Brain } from 'lucide-react';

export default function ExperienceSection() {
  const experiences = [
    {
      role: 'Machine Learning Intern',
      company: 'Cognizant',
      companyImage: '/internships/cognizant.png',
      location: 'Coimbatore',
      duration: 'April 2026 – July 2026',
      badge: '3-Month Internship',
      domain: ['Python', 'SQL', 'PySpark', 'Feature Engineering', 'NLP', 'Machine Learning Algorithms', 'Data Preprocessing', 'Model Evaluation', 'Exploratory Data Analysis'],
      description: 'Successfully completed a three-month internship in the Machine Learning domain.',
      responsibilities: [
        'Developed real-world Machine Learning solutions involving data preprocessing, feature engineering, predictive modeling, and analytics.',
        'Worked extensively with Python, SQL, PySpark, and advanced ML algorithms for large-scale data handling.',
        'Applied Natural Language Processing (NLP) techniques to structure unstructured textual data.',
        'Optimized models using evaluation metrics and hyperparameter tuning while strengthening end-to-end ML lifecycle knowledge.',
      ],
      icon: Brain,
    },
    {
      role: 'Data Science Intern',
      company: 'Nextskill',
      companyImage: '/internships/nextskill tech.png',
      location: 'Coimbatore',
      duration: 'June 2025 – August 2025',
      badge: 'Data Science',
      domain: ['Data Analysis', 'EDA', 'Machine Learning', 'Visualization', 'Python'],
      responsibilities: [
        'Worked on data preprocessing and visualization using NumPy, Pandas, and Matplotlib.',
        'Conducted Exploratory Data Analysis (EDA) to discover key statistical distributions and patterns.',
        'Performed Feature Engineering for enhanced model precision and recall.',
        'Built Machine Learning models for Regression and Classification tasks.',
        'Generated actionable business insights through data visualization and statistical reporting.',
      ],
      icon: Database,
    },
    {
      role: 'AI Intern',
      company: 'Brainery Spot Technology',
      companyImage: '/internships/brain spot tech.png',
      location: 'Coimbatore',
      duration: 'February 2025 – April 2025',
      badge: 'Artificial Intelligence',
      domain: ['Artificial Intelligence', 'Machine Learning', 'Python', 'NLP', 'Image Recognition'],
      responsibilities: [
        'Gained hands-on experience in Artificial Intelligence using Python focusing on real-world applications.',
        'Performed data preprocessing using NumPy, Pandas, and Scikit-Learn.',
        'Developed Machine Learning models for Image Recognition and Natural Language Processing.',
        'Implemented complete AI workflows including data cleaning, feature extraction, model training, evaluation, and optimization.',
      ],
      icon: Code2,
    },
  ];

  return (
    <section id="experience" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5 text-blue-600" />
            <span>Career Progression</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Experience & Internships
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Industry exposure across leading tech organizations in AI, Machine Learning, Data Science, and Big Data.
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-blue-200 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const IconComponent = exp.icon;
              const isEven = index % 2 === 0;

              return (
                <div key={index} className="relative flex flex-col sm:flex-row items-center group">
                  
                  {/* Timeline Icon Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-2xl bg-white border-2 border-blue-600 flex items-center justify-center text-blue-600 shadow-md group-hover:bg-blue-600 group-hover:text-white transition-all z-10 hidden sm:flex">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  {/* Card Content Wrapper */}
                  <div className={`w-full sm:w-[calc(50%-2rem)] ${isEven ? 'sm:mr-auto sm:pr-4' : 'sm:ml-auto sm:pl-4'}`}>
                    <div className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-200 shadow-sm relative">
                      
                      {/* Badge & Duration */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                          <Calendar className="w-3 h-3 text-blue-600" />
                          {exp.duration}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md">
                          {exp.badge}
                        </span>
                      </div>

                      {/* Role */}
                      <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                        {exp.role}
                      </h3>
                      
                      {/* Company Logo & Location */}
                      <div className="flex items-center gap-3 mt-2">
                        <img 
                          src={exp.companyImage} 
                          alt={exp.company}
                          className="h-8 w-auto object-contain"
                        />
                        <span className="text-slate-500 font-normal flex items-center gap-1 text-xs">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {exp.location}
                        </span>
                      </div>

                      {exp.description && (
                        <p className="text-xs text-slate-600 italic mt-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                          "{exp.description}"
                        </p>
                      )}

                      {/* Domain Badges */}
                      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                        {exp.domain.map((item, dIdx) => (
                          <span key={dIdx} className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md border border-slate-200/60">
                            {item}
                          </span>
                        ))}
                      </div>

                      {/* Responsibilities list */}
                      <ul className="mt-4 space-y-2 text-xs text-slate-600">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}