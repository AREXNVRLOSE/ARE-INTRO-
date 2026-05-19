import { motion } from 'motion/react';
import { ArrowRight, Code, Palette, Server } from 'lucide-react';
import { useEffect, useState } from 'react';

const roles = ['Developer', 'Designer', 'Hosting Owner'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length === currentRole.length) {
          setIsDeleting(true);
          clearTimeout(timeout);
          setTimeout(() => {}, 2000); // Wait before deleting
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 150);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative flex min-h-screen flex-col items-center justify-center pt-24 px-6">
      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-white/60 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-blue opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-blue"></span>
            </span>
            <span>Available for new projects</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-[0.9] tracking-tighter">
            HEY, I’M <br />
            <span className="text-glow-blue bg-clip-text text-transparent bg-gradient-to-r from-neon-blue to-neon-purple">AREX</span>
          </h1>

          <div className="text-xl md:text-2xl font-display font-medium text-white/50 mb-8 h-8">
            {displayText}<span className="animate-pulse text-neon-blue">|</span>
          </div>

          <p className="max-w-md text-white/60 mb-10 text-lg leading-relaxed">
            I build modern websites, premium hosting solutions and powerful digital experiences.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a 
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 rounded-full bg-white text-black px-8 py-4 font-bold transition-all hover:glow-blue"
            >
              <span>Contact Me</span>
              <ArrowRight size={20} />
            </motion.a>
            <motion.a 
              href="#portfolio"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 rounded-full border border-white/20 px-8 py-4 font-bold text-white transition-all hover:bg-white/5"
            >
              <span>My Projects</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Right Content - Profile Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative group"
        >
          {/* Glowing Border Background */}
          <div className="absolute -inset-4 opacity-20 transition duration-1000 group-hover:opacity-40 rounded-[2.5rem]" 
               style={{ background: 'radial-gradient(circle at center, var(--color-neon-blue) 0%, var(--color-neon-purple) 50%, transparent 100%)' }} />
          
          <div className="relative glass aspect-square max-w-[450px] mx-auto rounded-[2rem] overflow-hidden p-1">
             <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue/20 to-neon-purple/20 opacity-30" />
             <div className="relative h-full w-full rounded-[1.8rem] bg-black/80 flex flex-col items-center justify-center p-8 border border-white/5">
                {/* Profile Avatar Placeholder */}
                <div className="w-32 h-32 rounded-full border-2 border-neon-blue p-2 mb-6">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                    <span className="text-4xl font-bold">A</span>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-2">AREX</h3>
                <p className="text-white/40 text-sm mb-8">@thearex.official</p>

                <div className="grid grid-cols-3 gap-4 w-full">
                  {[
                    { icon: <Code size={20} />, label: 'Web' },
                    { icon: <Palette size={20} />, label: 'UI/UX' },
                    { icon: <Server size={20} />, label: 'Host' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/10">
                      <div className="text-neon-blue">{item.icon}</div>
                      <span className="text-[10px] uppercase tracking-widest text-white/40">{item.label}</span>
                    </div>
                  ))}
                </div>
             </div>
          </div>

          {/* Floating badges */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-4 -right-4 glass px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2"
          >
            <div className="h-2 w-2 rounded-full bg-green-500" />
            <span>Success Rate 100%</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
