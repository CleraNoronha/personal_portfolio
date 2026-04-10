"use client"

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'AI Course Generator',
    description: 'Next.js, React, TypeScript, TailwindCSS\n• Engineered an AI-driven system that generates structured course modules from user topics or textbooks.\n• Leveraged LLM-based generation to create detailed learning material and quizzes with 50+ questions per module, reducing manual content creation time by ~90%.',
    tech: 'Next.js • React • TypeScript • Tailwind • AI/LLM',
    github: 'https://github.com/CleraNoronha/ai-course-generator',
    demo: 'https://ai-course-new-six.vercel.app/'
  },
  {
    title: 'Network Traffic Analyzer',
    description: 'Python, Flask, Scapy, Chart.js\n• Created a real-time packet monitoring tool capable of capturing 1000+ network packets per minute using Scapy.\n• Enabled classification of 6+ network protocols including TCP, UDP, ICMP, HTTP, DNS, and ARP to examine traffic patterns.',
    tech: 'Python • Flask • Scapy • Chart.js',
    github: 'https://github.com/CleraNoronha/network-traffic-analyzer',
    demo: 'https://network-traffic-analyzer-mzti.onrender.com/'
  },
  {
    title: 'Gamified DSA Learning Platform',
    description: 'React, Vite, Monaco Editor\n• Created a gamified learning platform with 50+ lessons across 10 modules for Data Structures & Algorithms.\n• Introduced XP progression, streak tracking, achievements, and leaderboard system.',
    tech: 'React • Vite • Monaco Editor',
    github: 'https://github.com/CleraNoronha/gamified-learning',
    demo: 'https://secure-audio-data-transfer.onrender.com/'
  },
  {
    title: 'URL Shortening Service',
    description: 'Node.js, Express.js, MongoDB\n• Built a backend service converting long URLs into compact shareable links, reducing link length by up to 90%.\n• Optimized MongoDB schema to enable efficient URL mapping storage and rapid link retrieval.',
    tech: 'Node.js • Express • MongoDB',
    github: 'https://github.com/CleraNoronha/Url-Shortner',
    demo: 'https://url-shortener-phi.vercel.app/'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-32 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Handcrafted applications showcasing modern web technologies and real-world problem solving
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-slate-800/50 border border-slate-700/50 rounded-3xl p-8 h-full hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-blue-500/0 to-blue-500/50 group-hover:opacity-100 opacity-0 transition-all duration-500 -mr-px" />
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-slate-400 text-sm font-medium">{project.tech}</p>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    {project.demo && (
                      <Link href={project.demo} target="_blank" className="p-3 rounded-xl bg-slate-700 hover:bg-slate-600 transition-colors">
                        <ExternalLink size={20} />
                      </Link>
                    )}
                    <Link href={project.github} target="_blank" className="p-3 rounded-xl bg-slate-700 hover:bg-slate-600 transition-colors">
                      <ExternalLink size={20} />
                    </Link>
                  </div>
                </div>
                <p className="text-slate-300 leading-relaxed whitespace-pre-line">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

