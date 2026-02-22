import React from 'react';
import { motion } from 'motion/react';
import { SKILLS } from '../constants';

interface SkillCardProps {
  name: string;
  level: number;
  delay: number;
  icon: React.ElementType;
}

const SkillCard: React.FC<SkillCardProps> = ({ name, level, delay, icon: Icon }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="relative group"
  >
    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="relative p-6 rounded-2xl glass hover:bg-white/10 transition-all border border-white/5 group-hover:border-white/20">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
            <Icon size={18} />
          </div>
          <span className="font-bold text-white/90">{name}</span>
        </div>
        <span className="text-xs font-mono text-blue-400">{level}%</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2 }}
          className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
        />
      </div>
    </div>
  </motion.div>
);

export const Skills = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-display font-bold mb-4"
          >
            My <span className="text-blue-400">Skills</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-blue-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Frontend */}
          <div>
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 text-sm">01</span>
              Frontend Development
            </h3>
            <div className="space-y-4">
              {SKILLS.frontend.map((skill, i) => (
                <SkillCard key={skill.name} {...skill} delay={i * 0.1} />
              ))}
            </div>
          </div>

          {/* Backend */}
          <div>
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 text-sm">02</span>
              Backend & Database
            </h3>
            <div className="space-y-4">
              {SKILLS.backend.map((skill, i) => (
                <SkillCard key={skill.name} {...skill} delay={i * 0.1 + 0.3} />
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 text-sm">03</span>
              Tools & Others
            </h3>
            <div className="space-y-4">
              {SKILLS.tools.map((skill, i) => (
                <SkillCard key={skill.name} {...skill} delay={i * 0.1 + 0.5} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
