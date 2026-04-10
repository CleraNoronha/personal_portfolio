 "use client"

import { motion } from 'framer-motion';
import { GraduationCap, Award, Briefcase } from 'lucide-react';

const experiences = [
  {
    title: "Web Development Intern",
    institution: "Technglobal Pvt Ltd",
    period: "Jan 2026 – Present",
    location: "Remote",
    achievements: [
      "Developed 3+ responsive web applications with dynamic UI features, improving page load performance by 30%",
      "Designed RESTful APIs and managed database operations using MongoDB",
      "Implemented reusable components and optimized page load efficiency"
    ]
  }
];

const education = [
  {
    title: "B.E Computer Science",
    institution: "St. Joseph Engineering College, Mangaluru",
    period: "Aug 2022 – Present",
    cgpa: "8.62 CGPA",
    coursework: "Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks"
  }
];

const certifications = [
  "AWS Educate – Cloud Computing 101",
  "NPTEL Elite Certification in E-Business (Top 5%)",
  "Blockchain Developer Certification – TechA Prime 2024 Participant"
];

const Experience = () => {
  return (
    <section id="experience" className="py-32 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mb-6">
            Experience, Education & Certifications
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Professional experience, academic background and verified credentials
          </p>
        </motion.div>

        <div className="space-y-20">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h3 className="text-4xl font-bold text-white flex items-center gap-4 justify-center mb-12">
              <Briefcase className="w-12 h-12 text-blue-400" />
              Professional Experience
            </h3>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="flex items-start gap-6 p-8 bg-slate-800/50 border border-slate-700/50 rounded-3xl hover:border-blue-500/50 hover:bg-slate-800/70 transition-all duration-300">
                  <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/25">
                    <Award className="w-10 h-10 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold text-white mb-2">{exp.title}</h4>
                    <p className="text-xl font-semibold text-slate-300 mb-1">{exp.institution}</p>
                    <p className="text-lg text-slate-400 mb-6">{exp.period} • {exp.location}</p>
                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-slate-300 pl-6 relative before:absolute before:left-0 before:w-2 before:h-2 before:bg-blue-400 before:rounded-full before:mt-2 before:top-1/2 before:-translate-y-1/2">
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education & Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12"
          >
            {/* Education */}
            <div className="space-y-6 p-8 bg-slate-800/50 border border-slate-700/50 rounded-3xl hover:border-green-500/50 hover:bg-slate-800/70 transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-xl shadow-green-500/25">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white">Education</h3>
                </div>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-white mb-3">{education[0].title}</h4>
                <p className="text-xl font-semibold text-slate-300 mb-2">{education[0].institution}</p>
                <p className="text-slate-400 mb-4">{education[0].period}</p>
                <p className="text-lg font-medium text-emerald-400 mb-3">{education[0].cgpa}</p>
                <p className="text-slate-400 leading-relaxed">{education[0].coursework}</p>
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-6 p-8 bg-slate-800/50 border border-slate-700/50 rounded-3xl hover:border-yellow-500/50 hover:bg-slate-800/70 transition-all duration-300">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-xl shadow-yellow-500/25">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white">Certifications</h3>
                </div>
              </div>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group p-4 bg-slate-900/50 border border-slate-700/50 rounded-xl hover:border-yellow-400 hover:bg-slate-900 transition-all duration-300"
                  >
                    <p className="text-slate-200 font-medium group-hover:text-yellow-400 transition-colors">{cert}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience; 
