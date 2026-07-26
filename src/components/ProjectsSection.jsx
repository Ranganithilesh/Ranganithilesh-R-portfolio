import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Sparkles, Layers, FileCode2, X, Check, ArrowRight } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'ONLINE RECHARGE MOBILE PORTAL WEBSITE',
      shortTitle: 'Mobile Recharge Portal',
      category: 'Full-Stack Web App',
      techStack: ['ReactJS', 'Django', 'Python', 'Spring Boot', 'REST APIs', 'MySQL'],
      description: 'Developed a secure full-stack mobile recharge platform enabling users to perform seamless recharge operations. Implemented user authentication, backend transaction management, REST APIs, payment workflows, and responsive frontend interfaces for a smooth user experience.',
      github: 'https://github.com/Ranganithilesh/APP-online-recharge',
      gradient: 'from-blue-500 to-indigo-600',
      projectOverview: 'Developed a secure full-stack mobile recharge platform that enables users to perform seamless prepaid and postpaid mobile recharges through an intuitive web interface. The platform integrates user authentication, recharge management, backend transaction processing, and payment workflows while providing a responsive and user-friendly experience.',
      howItWorks: 'The application follows a modern client-server architecture where the React frontend communicates with RESTful backend services for authentication, recharge requests, transaction validation, and payment processing. The backend securely manages user accounts, recharge history, and database operations while ensuring reliable communication between application layers.',
      keyFeatures: [
        'Secure Authentication – User registration, login, and protected account management',
        'Recharge Management – Perform prepaid and postpaid mobile recharge operations',
        'Payment Workflow – Integrated recharge transaction processing',
        'Transaction History – Store and retrieve recharge records securely',
        'Responsive UI – Mobile-friendly interface with smooth user experience',
        'REST API Integration – Structured communication between frontend and backend services'
      ],
      technicalArchitecture: 'Engineered using ReactJS for the frontend and Django with Python for backend services, exposing REST APIs for application communication. Spring Boot services complement backend processing while MySQL provides persistent storage for users, recharge records, and transaction details. The system follows a modular full-stack architecture emphasizing security, scalability, and maintainability.',
      projectImpact: 'Simplified the mobile recharge process by providing a secure digital platform that automates recharge workflows, reduces manual effort, and demonstrates expertise in full-stack development, API integration, database management, and secure transaction handling.'
    },
    {
      id: 2,
      title: 'FREELANCER WEBSITE',
      shortTitle: 'Freelancer Marketplace Platform',
      category: 'Full-Stack Platform',
      techStack: ['ReactJS', 'HTML', 'CSS', 'Python', 'Django', 'Spring Boot', 'MySQL'],
      description: 'Developed a freelance marketplace platform connecting clients and freelancers. Implemented project listings, bidding systems, secure authentication, responsive interfaces, and efficient database management.',
      github: 'https://github.com/Ranganithilesh/FreelancerProject',
      gradient: 'from-indigo-500 to-purple-600',
      projectOverview: 'Developed a full-stack freelance marketplace platform that connects clients with freelancers through a centralized web application. The platform enables clients to post projects, freelancers to submit bids, and both parties to collaborate through a secure, responsive, and user-friendly interface.',
      howItWorks: 'The application follows a client-server architecture where users can register as clients or freelancers, create and browse project listings, submit bids, and manage project interactions. The React frontend communicates with backend REST services that handle authentication, project management, bid processing, and database operations, ensuring secure and efficient workflows.',
      keyFeatures: [
        'Secure Authentication – User registration, login, and role-based access for clients and freelancers',
        'Project Listings – Clients can create, edit, and manage freelance projects',
        'Bidding System – Freelancers can browse projects and submit competitive proposals',
        'Project Management – Track project status and user interactions efficiently',
        'Responsive User Interface – Optimized experience across desktop and mobile devices',
        'Database Management – Secure storage of users, projects, bids, and related information'
      ],
      technicalArchitecture: 'Built using ReactJS, HTML, and CSS for a responsive frontend, while Django and Python power the backend business logic and RESTful services. Spring Boot complements backend processing, and MySQL provides reliable relational database storage for users, project listings, bids, and application data. The platform follows a modular full-stack architecture designed for scalability, maintainability, and secure communication.',
      projectImpact: 'Digitized the freelance hiring process by providing a centralized platform for project posting, bidding, and collaboration. The project demonstrates expertise in full-stack web development, authentication systems, database design, REST API integration, and scalable application architecture.'
    },
    {
      id: 3,
      title: 'PUBMED MEDICAL APPLICATION',
      shortTitle: 'PubMed AI Biomedical RAG App',
      category: 'AI & Machine Learning',
      techStack: ['Python', 'Machine Learning', 'TensorFlow', 'NLP', 'RAG', 'REST APIs'],
      description: 'Built an AI-powered biomedical search application supporting semantic search, PMID lookup, Retrieval-Augmented Generation (RAG), automated summarization, intelligent medical entity extraction, and API-based biomedical information retrieval.',
      github: 'https://github.com/Ranganithilesh/search',
      gradient: 'from-blue-600 to-cyan-600',
      projectOverview: 'Developed an AI-powered biomedical search and knowledge retrieval platform that enables users to explore medical literature using semantic search, PMID lookup, and Retrieval-Augmented Generation (RAG). The application leverages Natural Language Processing (NLP) and machine learning to deliver intelligent summaries, extract key biomedical entities, and provide accurate, context-aware responses from PubMed research articles.',
      howItWorks: 'The platform accepts natural language medical queries or PMIDs and retrieves relevant biomedical publications through PubMed APIs. A semantic search pipeline identifies the most relevant research papers, while a Retrieval-Augmented Generation (RAG) framework enriches Large Language Model responses with trusted scientific literature. NLP models perform automated summarization and medical entity extraction to present concise and meaningful insights.',
      keyFeatures: [
        'Semantic Biomedical Search – Retrieve relevant research papers using meaning-based search',
        'PMID Lookup – Instantly fetch publications using PubMed identifiers',
        'Retrieval-Augmented Generation (RAG) – Generate context-aware responses grounded in scientific literature',
        'Automated Summarization – Produce concise summaries of complex biomedical research',
        'Medical Entity Extraction – Identify diseases, drugs, genes, and other biomedical entities using NLP',
        'API Integration – Retrieve and process biomedical information through REST-based services'
      ],
      technicalArchitecture: 'Built using Python with machine learning and Natural Language Processing pipelines for semantic understanding and biomedical text analysis. TensorFlow powers AI models, while a Retrieval-Augmented Generation (RAG) workflow combines vector-based retrieval with LLM reasoning to generate reliable responses. REST APIs integrate external biomedical databases, enabling efficient retrieval, processing, and presentation of medical research information.',
      projectImpact: 'Enhanced biomedical literature exploration by transforming traditional keyword-based searches into intelligent AI-driven knowledge retrieval. The platform enables faster access to relevant medical research, improves information discovery through semantic understanding, and demonstrates expertise in machine learning, NLP, RAG architectures, API integration, and AI-powered healthcare applications.'
    },
    {
      id: 4,
      title: 'IMAGE CAPTION GENERATOR',
      shortTitle: 'Deep Learning Image Captioner',
      category: 'Deep Learning & CV',
      techStack: ['Python', 'TensorFlow', 'Keras', 'CNN (InceptionV3)', 'LSTM', 'NLP Metrics'],
      description: 'Developed a Deep Learning-based image captioning system integrating CNN and LSTM architectures to automatically generate context-aware image descriptions. Evaluated model performance using standard NLP metrics.',
      github: 'https://github.com/Ranganithilesh/IMAGE-CAPTION-GENERATOR',
      gradient: 'from-sky-500 to-blue-700',
      projectOverview: 'Developed a deep learning-based image captioning system that automatically generates meaningful and context-aware textual descriptions for images. The model combines Convolutional Neural Networks (CNNs) for visual feature extraction with Long Short-Term Memory (LSTM) networks for natural language generation, enabling accurate image understanding and caption synthesis.',
      howItWorks: 'The system processes an input image using a pre-trained InceptionV3 CNN to extract high-level visual features. These features are then passed to an LSTM-based sequence generation model that predicts captions word by word. The generated captions are evaluated using standard NLP metrics to measure their accuracy and similarity to human-written descriptions.',
      keyFeatures: [
        'Automatic Image Captioning – Generate descriptive captions for uploaded images',
        'CNN Feature Extraction – Extract rich visual representations using InceptionV3',
        'LSTM Language Generation – Produce coherent and context-aware natural language captions',
        'Sequence Prediction – Generate captions one word at a time using deep learning',
        'Performance Evaluation – Assess caption quality using standard NLP evaluation metrics',
        'Scalable Architecture – Modular pipeline for image processing and text generation'
      ],
      technicalArchitecture: 'Built using Python with TensorFlow and Keras to develop an end-to-end deep learning pipeline. A pre-trained InceptionV3 CNN extracts image embeddings, which are combined with an LSTM decoder for sequence modeling and caption generation. The model is trained on image-caption datasets and evaluated using established NLP metrics such as BLEU to measure caption quality and linguistic accuracy.',
      projectImpact: 'Demonstrated the integration of computer vision and natural language processing by enabling automatic image-to-text generation. The project showcases expertise in deep learning, sequence modeling, CNN-LSTM architectures, TensorFlow development, and AI applications that bridge visual understanding with natural language generation.'
    },
    {
      id: 5,
      title: 'OPTIMIZED RESOURCE ALLOCATION FOR HOMELESS SHELTER MANAGEMENT',
      shortTitle: 'AI-Powered Homeless Shelter Platform',
      category: 'AI & Social Welfare System',
      techStack: ['React.js', 'Django REST Framework', 'Python', 'Firebase', 'OpenStreetMap', 'NLP', 'Speech Recognition', 'MySQL'],
      description: 'Developed an AI-powered web platform connecting homeless individuals with nearby shelters in real-time. Integrated voice assistance, SOS emergency alerts, multilingual support, and interactive GPS-based mapping to ensure inclusive access and optimized resource allocation for social welfare.',
      github: 'https://github.com/Ranganithilesh/final-year-project',
      gradient: 'from-emerald-500 to-teal-600',
      projectOverview: 'Developed an AI-powered homeless shelter management platform that intelligently connects homeless individuals with nearby shelters based on real-time availability and location. The platform leverages AI, geospatial mapping, multilingual communication, and emergency assistance features to improve accessibility and optimize shelter resource allocation.',
      howItWorks: 'The platform continuously retrieves shelter availability and location information while integrating GPS-based mapping to recommend the nearest suitable shelters. AI-powered voice assistance enables natural interaction for users with limited literacy, while multilingual support and SOS emergency services ensure inclusive accessibility across diverse communities.',
      keyFeatures: [
        'AI Shelter Recommendation – Intelligent matching based on location and shelter availability',
        'Interactive GPS Mapping – Real-time visualization of nearby shelters',
        'Voice Assistant – AI-powered voice interaction for easy accessibility',
        'SOS Emergency Alerts – Quick emergency assistance for vulnerable individuals',
        'Multilingual Support – Inclusive communication across multiple languages',
        'Real-Time Shelter Updates – Dynamic availability tracking for efficient resource allocation'
      ],
      technicalArchitecture: 'Built using React.js for an interactive frontend and Django REST Framework for scalable backend APIs. Firebase manages authentication and real-time synchronization, while OpenStreetMap provides geospatial mapping and navigation capabilities. Python powers backend logic and AI-assisted recommendation workflows, enabling efficient communication between users and shelter services.',
      projectImpact: 'Improved shelter accessibility through intelligent automation and real-time resource allocation, reducing the time required to locate available shelters while showcasing expertise in AI integration, geospatial systems, REST APIs, and scalable full-stack application development.'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <FolderGit2 className="w-3.5 h-3.5 text-blue-600" />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Key Engineering Projects
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Real-world applications spanning Artificial Intelligence, Machine Learning, NLP, RAG, Deep Learning, and Full-Stack Web Development.
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="glass-card glass-card-hover rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between overflow-hidden group bg-white"
            >
              {/* Project Card Header Banner */}
              <div className={`h-40 bg-gradient-to-r ${project.gradient} p-6 relative flex flex-col justify-between text-white overflow-hidden`}>
                <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-4 translate-y-4">
                  <FileCode2 className="w-48 h-48" />
                </div>
                
                <div className="flex items-center justify-between z-10">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white border border-white/30">
                    {project.category}
                  </span>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white transition-colors"
                    title="View GitHub Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                </div>

                <div className="z-10">
                  <h3 className="text-lg font-bold tracking-tight text-white line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-white/80 font-medium">
                    {project.shortTitle}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack Badges */}
                <div>
                  <h4 className="text-[11px] font-bold uppercase text-slate-400 tracking-wider mb-2">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-medium bg-blue-50 text-blue-700 border border-blue-100 px-2.5 py-0.5 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Footer Actions */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer group-hover:translate-x-1 transition-transform"
                  >
                    <span>View Project Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>Source Code</span>
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          {/* 
            MODAL STRUCTURE FIX: 
            1. Removed global padding from the main container.
            2. Added `flex flex-col` and `overflow-hidden` to respect rounded corners.
            3. Header and Footer are now `shrink-0` with their own padding, making them naturally sticky.
            4. Body handles the `flex-1` and `overflow-y-auto` scrolling.
          */}
          <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col overflow-hidden relative">
            
            {/* Modal Header (Sticky Top) */}
            <div className="flex items-start justify-between p-6 sm:p-8 pb-4 border-b border-slate-100 bg-white z-20 shrink-0">
              <div>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2 tracking-tight">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
              {/* Project Overview */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  Project Overview
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {selectedProject.projectOverview}
                </p>
              </div>

              {/* How It Works */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-600" />
                  How It Works
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {selectedProject.howItWorks}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600" />
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {selectedProject.keyFeatures.map((feat, fIdx) => {
                    const [featureTitle, featureDesc] = feat.split(' – ');
                    return (
                      <li key={fIdx} className="flex items-start gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <Check className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-700">
                          <span className="font-semibold text-slate-900">{featureTitle}</span>
                          {featureDesc && <span className="text-slate-600"> – {featureDesc}</span>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Technical Architecture */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <FileCode2 className="w-4 h-4 text-blue-600" />
                  Technical Architecture
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {selectedProject.technicalArchitecture}
                </p>
              </div>

              {/* Technologies Used */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4 text-blue-600" />
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Impact */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-blue-600" />
                  Project Impact
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                  {selectedProject.projectImpact}
                </p>
              </div>

              {/* Project Links */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                  Project Links
                </h4>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-sm font-semibold shadow-sm transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Source Code on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
            </div>

            {/* Modal Footer (Sticky Bottom) */}
            <div className="flex items-center justify-end p-6 sm:p-8 pt-4 border-t border-slate-100 bg-white z-20 shrink-0">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}