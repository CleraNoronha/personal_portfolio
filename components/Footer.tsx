"use client"

import { Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      className="bg-gradient-to-t from-slate-900 to-slate-950 border-t border-slate-800/50 py-20 mt-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 items-start">
          {/* Brand & Description */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Link href="#home" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Clera Noronha
            </Link>
            <p className="text-slate-400 max-w-md leading-relaxed">
              Passionate Full-Stack Developer building scalable web applications with modern technologies.
              Currently open to new opportunities.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold text-white">Quick Links</h3>
            <div className="space-y-3 text-slate-400">
              <Link href="#home" className="hover:text-white transition-colors flex items-center gap-2 group">
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full group-hover:bg-blue-400 transition-colors" />
                Home
              </Link>
              <Link href="#about" className="hover:text-white transition-colors flex items-center gap-2 group">
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full group-hover:bg-blue-400 transition-colors" />
                About
              </Link>
              <Link href="#projects" className="hover:text-white transition-colors flex items-center gap-2 group">
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full group-hover:bg-blue-400 transition-colors" />
                Projects
              </Link>
              <Link href="#contact" className="hover:text-white transition-colors flex items-center gap-2 group">
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full group-hover:bg-blue-400 transition-colors" />
                Contact
              </Link>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 lg:col-span-2"
          >
            <h3 className="text-xl font-semibold text-white">Get In Touch</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-slate-800/50 rounded-xl">
                <Mail className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-400">clera.noronha@email.com</p>
                  <Link href="mailto:noronhaclera2004@email.com" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                    Send Email
                  </Link>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span className="text-slate-400">Kumta</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span className="text-slate-400">9980236550</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/50 mt-16 pt-12 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; 2025 Clera Noronha. Built with Next.js 16 & Tailwind CSS 4.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="https://github.com/cleranoronha/portfolio" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors group flex items-center gap-1">
              Source on GitHub
            </Link>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;

