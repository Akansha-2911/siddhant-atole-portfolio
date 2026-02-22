import { motion } from 'motion/react';
import { Link } from 'react-scroll';
import { SOCIAL_LINKS } from '../constants';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white text-sm">
              SA
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              Siddhant<span className="text-blue-400">.</span>
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-6"
          >
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-white/40 transition-all duration-300 hover:scale-110 ${social.color}`}
                aria-label={social.name}
              >
                <social.icon size={20} />
              </a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/30 text-sm font-medium"
          >
            © {currentYear} Siddhant Anand Atole. All rights reserved.
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center"
        >
          <Link
            to="home"
            smooth={true}
            duration={1000}
            className="text-[10px] uppercase tracking-[0.2em] text-white/20 hover:text-white transition-colors cursor-pointer font-bold"
          >
            Back to Top
          </Link>
        </motion.div>
      </div>
    </footer>
  );
};
