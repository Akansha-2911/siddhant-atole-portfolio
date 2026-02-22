import { motion } from 'motion/react';
import { Link } from 'react-scroll';
import { ArrowRight, Code, Cpu, Globe, Layout, Smartphone } from 'lucide-react';

const FloatingIcon = ({ icon: Icon, delay, className }: { icon: any, delay: number, className: string }) => (
  <motion.div
    initial={{ y: 0 }}
    animate={{ y: [-15, 15, -15] }}
    transition={{
      duration: 4,
      repeat: Infinity,
      delay,
      ease: "easeInOut"
    }}
    className={className}
  >
    <div className="p-3 rounded-2xl glass shadow-xl shadow-blue-500/10">
      <Icon className="text-blue-400" size={24} />
    </div>
  </motion.div>
);

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Available for Projects
          </motion.div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-extrabold leading-tight mb-6">
            Hi, I'm <br />
            <span className="text-gradient">Siddhant Anand Atole</span>
          </h1>
          
          <p className="text-lg text-white/60 max-w-xl mb-10 leading-relaxed">
            First-year Information Technology diploma student at AISSM College, Pune. 
            Passionate about building modern web applications and solving real-world 
            problems through elegant code.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-80}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 font-bold text-white shadow-lg shadow-blue-600/25 hover:scale-105 transition-transform cursor-pointer flex items-center gap-2"
            >
              Get in Touch <ArrowRight size={20} />
            </Link>
            <Link
              to="projects"
              smooth={true}
              duration={500}
              offset={-80}
              className="px-8 py-4 rounded-xl glass font-bold text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              View My Work
            </Link>
          </div>
        </motion.div>

        {/* Right Visuals */}
        <div className="relative hidden lg:block">
          {/* Orbit Element */}
          <div className="relative w-[500px] h-[500px] flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.05, 1] }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute w-full h-full border border-white/5 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360, scale: [1, 1.08, 1] }}
              transition={{ 
                rotate: { duration: 30, repeat: Infinity, ease: "linear" },
                scale: { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute w-[80%] h-[80%] border border-white/5 rounded-full"
            />
            
            {/* Central Glow */}
            <div className="absolute w-64 h-64 bg-blue-500/20 rounded-full blur-[80px]" />
            <div className="absolute w-32 h-32 bg-purple-500/30 rounded-full blur-[60px]" />
            
            {/* Floating Icons */}
            <FloatingIcon icon={Code} delay={0} className="absolute top-10 right-10" />
            <FloatingIcon icon={Layout} delay={1} className="absolute bottom-20 right-0" />
            <FloatingIcon icon={Globe} delay={2} className="absolute top-1/2 -left-10" />
            <FloatingIcon icon={Smartphone} delay={1.5} className="absolute top-0 left-20" />
            <FloatingIcon icon={Cpu} delay={0.5} className="absolute bottom-10 left-1/4" />
            
            {/* Main Image Placeholder / Avatar */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="relative w-72 h-72 rounded-full overflow-hidden border-2 border-white/10 glass p-2"
            >
              <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center overflow-hidden">
                 <img 
                  src="https://picsum.photos/seed/tech-profile/400/400" 
                  alt="Siddhant" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-blue-500 to-transparent" />
      </motion.div>
    </section>
  );
};
