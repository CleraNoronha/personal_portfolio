"use client"

import { motion } from 'framer-motion';
import { Mail, Gift, Users, Phone } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-gradient-to-t from-slate-950 to-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-green-400 via-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
            Let's Build Something Amazing
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Ready to transform your ideas into reality? Let's connect and create something extraordinary together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-blue-500/50 transition-all duration-300 hover:scale-[1.02]">
                <Mail className="w-8 h-8 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-slate-400 font-medium mb-1">Email</p>
                  <Link href="mailto:noronhaclera2004@gmail.com" className="text-white font-semibold text-lg hover:text-blue-400 transition-colors">
                    noronhaclera2004@gmail.com
                  </Link>
                </div>
              </div>
              <div className="flex items-start gap-4 p-6 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-blue-500/50 transition-all duration-300 hover:scale-[1.02]">
                <Phone className="w-8 h-8 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-slate-400 font-medium mb-1">Phone</p>
                  <Link href="tel:+919980236550" className="text-white font-semibold text-lg hover:text-green-400 transition-colors">
                    +91 99802 36550
                  </Link>
                </div>
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              <motion.a 
                href="https://github.com/cleranoronha" 
                target="_blank" 
                rel="noopener noreferrer"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="flex-1 p-4 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-purple-500/50 hover:bg-slate-800/70 transition-all duration-300 flex items-center gap-3 justify-center group"
              >
                <Gift className="w-7 h-7 text-slate-400 group-hover:text-purple-400 transition-colors duration-200" />
                <span className="font-semibold text-slate-300 group-hover:text-purple-400 transition-colors duration-200">Github</span>
              </motion.a>
              <motion.a 
                href="https://linkedin.com/in/cleranoronha" 
                target="_blank" 
                rel="noopener noreferrer"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05, rotate: -5 }}
                className="flex-1 p-4 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-blue-500/50 hover:bg-slate-800/70 transition-all duration-300 flex items-center gap-3 justify-center group"
              >
                <Users className="w-7 h-7 text-slate-400 group-hover:text-blue-400 transition-colors duration-200" />
                <span className="font-semibold text-slate-300 group-hover:text-blue-400 transition-colors duration-200">LinkedIn</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 md:p-12 shadow-2xl shadow-slate-900/50 hover:shadow-2xl hover:shadow-blue-500/20 transition-shadow duration-300"
          >
            <h3 className="text-2xl font-bold text-white mb-8 text-center">
              Send me a message
            </h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Name
                  </label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all duration-300 hover:border-blue-400/50 hover:shadow-md hover:shadow-blue-500/10" 
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Email
                  </label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all duration-300 hover:border-blue-400/50 hover:shadow-md hover:shadow-blue-500/10" 
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  Message
                </label>
                <textarea 
                  rows={6}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all duration-300 hover:border-purple-400/50 hover:shadow-md hover:shadow-purple-500/10 resize-vertical"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-lg py-6 font-semibold shadow-xl shadow-blue-500/25 hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-300 rounded-2xl text-white border-0"
              >
                <span>Send Message</span>
                <span className="ml-2">→</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

