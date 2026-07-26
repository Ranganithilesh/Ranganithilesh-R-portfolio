import React from 'react';
import { Award, CheckCircle2, ShieldCheck, Sparkles, ExternalLink } from 'lucide-react';

export default function CertificationsSection() {
  const certifications = [
    {
      title: 'AWS Academy Cloud Foundations',
      issuer: 'Amazon Web Services (AWS)',
      category: 'Cloud Computing & Infrastructure',
      date: 'Verified Credentials',
      color: 'border-amber-200 text-amber-600 bg-amber-50',
      description: 'Foundational concepts of AWS Cloud architecture, IAM, S3, EC2, security best practices, and pricing models.',
      image: '/logos/aws badge.jpg',
      certificateUrl:'/certificates/aws-cloud-foundations.jpg' , // Add your image path here
    },
    {
      title: 'Micro Certification - ServiceNow',
      issuer: 'ServiceNow',
      category: 'Enterprise Automation & Cloud Platform',
      date: 'Verified Credentials',
      color: 'border-emerald-200 text-emerald-600 bg-emerald-50',
      description: 'Platform fundamentals, automated workflow scripting, incident management, and cloud enterprise services.',
      image: '/logos/service now.png',
      certificateUrl: '/certificates/servicenow-micro.jpg',
    },
    {
      title: 'Google AI Essentials',
      issuer: 'Google',
      category: 'Artificial Intelligence & Machine Learning',
      date: 'Verified Credentials',
      color: 'border-blue-200 text-blue-600 bg-blue-50',
      description: 'Generative AI concepts, prompt engineering, practical AI applications, and ethical AI implementation.',
      image: '/logos/google badge.jpg',
      certificateUrl: '/certificates/google-ai-essentials.jpg',
    },
    {
      title: 'Python for Data Science, AI & Development',
      issuer: 'IBM',
      category: 'Data Science & Python Programming',
      date: 'Verified Credentials',
      color: 'border-indigo-200 text-indigo-600 bg-indigo-50',
      description: 'Python syntax, data structures, Pandas, NumPy, API interactions, and web scraping for data science.',
      image: '/logos/ibm badge.jpg',
      certificateUrl: '/certificates/ibm-python-datascience.jpg',
    },
  ];

  return (
    <section id="certifications" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-blue-600" />
            <span>Credentials & Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Industry Certifications
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Professional certifications from leading technology companies (AWS, Google, IBM, ServiceNow).
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="glass-card glass-card-hover rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden group bg-white"
            >
              {/* Certification Image */}
              <div className="relative h-48 bg-slate-50">
                <img 
                  src={cert.image} 
                  alt={cert.title}
                  className="w-full h-full object-contain p-6"
                />
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-bold px-3 py-1.5 rounded-full border ${cert.color}`}>
                    {cert.issuer}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    {cert.date}
                  </span>
                </div>

                {/* Certification Title */}
                <h3 className="text-xl font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
                  {cert.title}
                </h3>

                <p className="text-xs font-medium text-slate-500">
                  Domain: <span className="text-slate-700 font-semibold">{cert.category}</span>
                </p>

                <p className="text-slate-600 text-xs leading-relaxed">
                  {cert.description}
                </p>

                {/* Footer */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    Verified Completion
                  </span>
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 font-semibold hover:underline flex items-center gap-1 transition-colors"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}