import React from 'react';
import { BookOpen, Calendar, MapPin, Sparkles, CheckCircle2, Cpu, Code2, Bot, BrainCircuit } from 'lucide-react';

export default function WorkshopsSection() {
  const workshops = [
    {
      title: 'Neuro-Interactive AI Paper Presentation',
      organizer: 'Karpagam Institute of Technology',
      date: 'March 2024',
      award: 'Secured First Prize 🏆',
      icon: BrainCircuit,
      description: 'Presented research on human-AI cognitive feedback loops, intelligent interaction systems, and real-time model learning.',
      topics: ['Neuro-Interactive Models', 'Human-AI Collaboration', 'Technical Paper Defense'],
    },
    {
      title: 'Future of Coding: GitHub Copilot Unleashed',
      organizer: 'Bannari Amman Institute of Technology',
      date: 'Technical Workshop',
      icon: Code2,
      description: 'Learned GitHub Copilot for AI-assisted software development, intelligent code completion, debugging, prompt engineering, and developer productivity enhancement.',
      topics: ['GitHub Copilot', 'AI Pair Programming', 'Intelligent Debugging', 'Code Efficiency'],
    },
    {
      title: 'Master Gen AI Tools',
      organizer: 'Dr. NGP Arts and Science College',
      date: 'Hands-on Bootcamp',
      icon: Bot,
      description: 'Hands-on experience with modern Generative AI tools, LLM prompting strategies, dynamic asset generation, and real-world AI applications.',
      topics: ['Generative AI', 'LLM Prompting', 'AI Workflows', 'Productivity Tools'],
    },
    {
      title: 'Deep Learning Workshop',
      organizer: 'Top Engineers India in association with Mechanica IIT Madras',
      date: 'Specialized Workshop',
      icon: Cpu,
      description: 'Learned Neural Networks, Convolutional Neural Networks (CNNs), Recurrent Neural Networks (RNNs), TensorFlow, and PyTorch through practical implementation.',
      topics: ['Neural Networks', 'CNNs & Vision', 'RNNs & Sequential Data', 'TensorFlow & PyTorch'],
    },
  ];

  return (
    <section id="workshops" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5 text-blue-600" />
            <span>Continuous Learning</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Workshops & Technical Training
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Hands-on training, specialized AI workshops, and technology symposiums.
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Workshop Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {workshops.map((item, index) => {
            const IconComp = item.icon;
            return (
              <div
                key={index}
                className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-xs">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {item.date}
                      </span>
                    </div>

                    {item.award && (
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                        {item.award}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs font-medium text-blue-600 mb-3 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {item.organizer}
                  </p>

                  <p className="text-slate-600 text-xs leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                {/* Topics Covered */}
                <div>
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {item.topics.map((topic, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md border border-slate-200/60"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
