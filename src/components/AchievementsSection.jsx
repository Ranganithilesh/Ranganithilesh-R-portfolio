import React from 'react';
import { Trophy, Award, Star, Sparkles, Medal } from 'lucide-react';

export default function AchievementsSection() {
  const achievements = [
    {
      id: 1,
      title: 'First Place - National Level Paper Presentation',
      venue: 'Bannari Amman Institute of Technology',
      level: 'National Level Competition',
      award: '🏆 1st Prize Winner',
      topic: 'Artificial Intelligence & Machine Learning Innovations',
      description: 'Secured First Place for presenting innovative research on advanced AI architectures, machine learning models, and real-world deployment challenges.',
      highlightColor: 'from-amber-500 to-yellow-600',
      image: '/Achievements/bannari prize.jpeg',
    },
    {
      id: 2,
      title: 'First Place - College Level Paper Presentation',
      venue: 'Karpagam College of Technology',
      level: 'Inter-College Technical Symposium',
      award: '🏆 1st Prize Winner',
      topic: 'Neuro-Interactive AI',
      description: 'Secured First Place presenting paper on "Neuro-Interactive AI" focusing on human-AI cognitive interaction, intelligent neural interfaces, and responsive ML feedback loops.',
      highlightColor: 'from-blue-600 to-indigo-600',
      image: '/Achievements/karpagam prize.jpg',
    },
  ];

  return (
    <section id="achievements" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <Trophy className="w-3.5 h-3.5 text-blue-600" />
            <span>Honors & Awards</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Key Achievements
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Recognition in national level technical paper presentations and research symposiums.
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Achievement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className="glass-card glass-card-hover rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden group bg-white"
            >
              {/* Achievement Image - Full Cover */}
              <div className="relative h-48 w-full overflow-hidden">
                <img 
                  src={ach.image} 
                  alt={ach.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-700 shadow-sm">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                      {ach.award}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2">
                    {ach.title}
                  </h3>

                  <p className="text-xs font-semibold text-blue-600 mb-4">
                    {ach.venue} • <span className="text-slate-500 font-medium">{ach.level}</span>
                  </p>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-4 space-y-1">
                    <span className="text-[11px] font-bold uppercase text-slate-400 tracking-wider block">
                      Presentation Topic
                    </span>
                    <p className="text-sm font-bold text-slate-800">
                      {ach.topic}
                    </p>
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed">
                    {ach.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <Medal className="w-4 h-4 text-amber-500" />
                    Technical Excellence Award
                  </span>
                  <span className="font-bold text-slate-800">1st Place</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}