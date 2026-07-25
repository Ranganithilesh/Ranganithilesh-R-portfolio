import React from 'react';
import { Code, Brain, Cpu, Globe, Cloud, Database, Sparkles, CheckCircle2 } from 'lucide-react';

export default function SkillsSection() {
  const skillCategories = [
    {
      category: 'Programming Languages',
      icon: Code,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-100',
      skills: ['Python', 'Java', 'C++'],
    },
    {
      category: 'Machine Learning & Data Science',
      icon: Brain,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-100',
      skills: [
        'Scikit-Learn',
        'NumPy & Pandas',
        'Machine Learning',
        'Supervised Learning',
        'Unsupervised Learning',
        'Model Evaluation',
        'Feature Engineering',
        'EDA (Data Analysis)',
      ],
    },
    {
      category: 'Deep Learning & AI',
      icon: Cpu,
      color: 'text-violet-600',
      bgColor: 'bg-violet-50',
      borderColor: 'border-violet-100',
      skills: [
        'TensorFlow',
        'PyTorch',
        'Neural Networks (CNN/RNN/LSTM)',
        'Computer Vision',
        'Natural Language Processing (NLP)',
      ],
    },
    {
      category: 'Web Development',
      icon: Globe,
      color: 'text-sky-600',
      bgColor: 'bg-sky-50',
      borderColor: 'border-sky-100',
      skills: ['ReactJS', 'Django', 'REST APIs'],
    },
    {
      category: 'Cloud & Dev Tools',
      icon: Cloud,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-100',
      skills: ['AWS Cloud', 'Docker', 'Git & GitHub', 'Power BI'],
    },
    {
      category: 'Databases & Querying',
      icon: Database,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-100',
      skills: ['SQL / MySQL', 'Database Management'],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Technical Proficiency</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Skills & Expertise
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            A comprehensive overview of programming languages, frameworks, AI algorithms, and cloud tools.
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat, catIdx) => {
            const IconComp = cat.icon;
            return (
              <div
                key={catIdx}
                className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  {/* Category Title */}
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                    <div className={`w-10 h-10 rounded-xl ${cat.bgColor} border ${cat.borderColor} flex items-center justify-center ${cat.color} shadow-xs`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                      {cat.category}
                    </h3>
                  </div>

                  {/* Skills List */}
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Tag */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Verified Competency</span>
                  <span className="font-semibold text-blue-600">{cat.skills.length} Skills</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}