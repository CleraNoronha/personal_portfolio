"use client"

import { motion } from 'framer-motion';
import { Code, Database, Cloud, Smartphone, BarChart3 } from 'lucide-react';

const skills = [
  { category: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java"], icon: Code },
  { category: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "HTML/CSS"], icon: Smartphone },
  { category: "Backend", items: ["Node.js", "Express.js", "Flask", "REST APIs"], icon: Cloud },
  { category: "Databases", items: ["MongoDB", "MySQL"], icon: Database },
  { category: "Tools", items: ["Git/GitHub", "VS Code", "Postman", "Chart.js"], icon: BarChart3 },
  { category: "Concepts", items: ["DSA", "OOP", "Networks"], icon: BarChart3 }
];

const About = () => {
  return (
    <section id="about" className="py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-32"
        >
          <h2 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
            About Me
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-xl text-slate-300 leading-relaxed">
              Aspiring Software Engineer skilled in JavaScript, React, Next.js, TypeScript, and backend development with Node.js
              and Flask. Experienced in building full-stack and AI-powered applications including an AI Course Generator, Network
              Traffic Analyzer, URL Shortener, and Gamified DSA Learning Platform.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          id="skills"
          className="text-center"
        >
          <h3 className="text-4xl lg:text-5xl font-bold text-white mb-20">
            Tech Stack
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="flex items-center gap-4 mb-6">
                  <skill.icon className="w-12 h-12 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="text-xl font-semibold text-white">{skill.category}</h4>
                </div>
                <div className="space-y-2">
                  {skill.items.map((item) => (
                    <div key={item} className="flex items-center gap-3 text-slate-300 group-hover:text-slate-200 transition-colors">
                      <div className="w-2 h-2 bg-blue-400 rounded-full" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

