import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Target, User, ChevronDown, ChevronUp, BookOpen, Folder, Terminal, Sparkles } from 'lucide-react';

const AboutCard = ({ icon: Icon, title, content, delay }: { icon: any, title: string, content: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="p-6 rounded-2xl glass hover:bg-white/10 transition-colors group"
  >
    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
      <Icon className="text-blue-400" size={24} />
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-white/60 text-sm leading-relaxed">{content}</p>
  </motion.div>
);

export const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-display font-bold mb-4"
          >
            About <span className="text-blue-400">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-blue-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <AboutCard
            icon={User}
            title="Who I Am"
            content="I am Siddhant Anand Atole, a dedicated student and aspiring web developer. I love exploring new technologies and building things that live on the internet."
            delay={0.1}
          />
          <AboutCard
            icon={GraduationCap}
            title="Education"
            content="Currently pursuing a Diploma in Information Technology at AISSM College of Engineering, Pune. Focusing on core CS fundamentals and modern web stacks."
            delay={0.2}
          />
          <AboutCard
            icon={Target}
            title="Career Goal"
            content="My goal is to become a proficient Full Stack Developer, contributing to innovative projects that make a positive impact on the world."
            delay={0.3}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 p-8 rounded-3xl glass relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] -z-10" />
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-2xl font-bold mb-4">My Journey</h3>
              <p className="text-white/70 leading-relaxed mb-6">
                My interest in technology started when I first saw how lines of code could transform into beautiful, interactive websites. Since then, I've been on a continuous learning path, mastering the basics of frontend development and gradually moving towards backend systems.
              </p>
              
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-white/70 leading-relaxed mb-6">
                      At AISSM, I'm gaining solid theoretical knowledge while working on practical projects that challenge my problem-solving skills and creativity. I believe that the best way to learn is by doing, which is why I'm always looking for new challenges to tackle.
                    </p>
                    <p className="text-white/70 leading-relaxed mb-6">
                      Beyond coding, I enjoy participating in technical workshops and hackathons, where I can collaborate with like-minded individuals and learn from industry experts. My journey is just beginning, and I'm excited to see where my passion for technology takes me.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-2 text-blue-400 font-bold hover:text-blue-300 transition-colors group"
              >
                {isExpanded ? 'Read Less' : 'Read More About My Journey'}
                {isExpanded ? (
                  <ChevronUp size={20} className="group-hover:-translate-y-1 transition-transform" />
                ) : (
                  <ChevronDown size={20} className="group-hover:translate-y-1 transition-transform" />
                )}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                whileHover={{ y: -5 }}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center group cursor-default"
              >
                <div className="flex justify-center mb-2">
                  <BookOpen className="text-blue-400 group-hover:scale-115 transition-transform duration-300" size={20} />
                </div>
                <div className="text-3xl font-bold text-blue-400 mb-1">1st</div>
                <div className="text-xs text-white/50 uppercase font-bold">Year IT Student</div>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center group cursor-default"
              >
                <div className="flex justify-center mb-2">
                  <Folder className="text-purple-400 group-hover:scale-115 transition-transform duration-300" size={20} />
                </div>
                <div className="text-3xl font-bold text-purple-400 mb-1">5+</div>
                <div className="text-xs text-white/50 uppercase font-bold">Projects Done</div>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center group cursor-default"
              >
                <div className="flex justify-center mb-2">
                  <Terminal className="text-indigo-400 group-hover:scale-115 transition-transform duration-300" size={20} />
                </div>
                <div className="text-3xl font-bold text-indigo-400 mb-1">10+</div>
                <div className="text-xs text-white/50 uppercase font-bold">Tools Mastered</div>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center group cursor-default"
              >
                <div className="flex justify-center mb-2">
                  <Sparkles className="text-pink-400 group-hover:scale-115 transition-transform duration-300" size={20} />
                </div>
                <div className="text-3xl font-bold text-pink-400 mb-1">∞</div>
                <div className="text-xs text-white/50 uppercase font-bold">Learning Spirit</div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
