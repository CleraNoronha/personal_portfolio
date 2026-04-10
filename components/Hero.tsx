"use client"

import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-900/50 to-slate-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Profile Image */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-48 h-48 sm:w-64 sm:h-64 mx-auto rounded-3xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-1 ring-2 ring-slate-800/50 shadow-2xl"
          >
            <div className="w-full h-full rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
              <div className="text-6xl sm:text-7xl">👩‍💻</div>
            </div>
          </motion.div>

          {/* Name & Title */}
          <motion.div className="space-y-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <motion.h1 
              className="text-5xl sm:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight"
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Hi, I'm <span className="text-white">Clera Noronha</span>
            </motion.h1>
            <motion.p 
              className="text-xl sm:text-2xl text-slate-400 max-w-2xl mx-auto leading-relaxed"
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              Full-Stack Developer crafting beautiful, performant web experiences with modern technologies
            </motion.p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" asChild className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-lg px-8 py-6 font-semibold shadow-xl shadow-blue-500/25">
                <Link href="#projects">
                  View My Work 
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" size="lg" asChild className="text-lg px-8 py-6 font-semibold border-slate-700 hover:border-slate-600 hover:bg-slate-900/50">
                <Link href="#contact" className="flex items-center gap-2">
                  Get In Touch
                  <Download className="w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="flex gap-6 justify-center pt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
          >
            <motion.a href="https://github.com/cleranoronha" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1, y: -2 }} className="p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/70 transition-all duration-300 group">
              GH
            </motion.a>
            <motion.a href="https://linkedin.com/in/cleranoronha" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1, y: -2 }} className="p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/70 transition-all duration-300 group">
              LI
            </motion.a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            className="mt-20 flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <div className="w-px h-20 bg-gradient-to-b from-slate-600 to-transparent" />
            <div className="text-slate-600 text-sm font-medium rotate-90 whitespace-nowrap">Scroll Down</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

