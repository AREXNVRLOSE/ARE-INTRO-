import { motion } from 'motion/react';
import { Code, Palette, Server, Cpu, Globe, Rocket, Shield, Zap, ArrowRight } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              A bit <span className="text-neon-blue">about me</span>
            </h2>
            <div className="space-y-6 text-white/60 text-lg leading-relaxed">
              <p>
                I am AREX, a visionary developer and designer dedicated to crafting digital excellence. With a deep expertise in full-stack development and high-performance hosting architecture, I bridge the gap between aesthetic design and technical robustness.
              </p>
              <p>
                My mission is to provide businesses and creators with the tools they need to thrive. Every project I undertake is a blend of innovation, efficiency, and premium craftsmanship, ensuring your digital presence is not just seen, but remembered.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                { label: 'Technical Expertise', value: 'Elite' },
                { label: 'Global Projects', value: '200+' },
                { label: 'Uptime Reliability', value: '99.9%' },
                { label: 'Client Satisfaction', value: '100%' },
              ].map((stat, idx) => (
                <div key={idx} className="p-4 rounded-2xl glass">
                  <p className="text-white/40 text-sm mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
             <div className="space-y-4 pt-12">
               <div className="h-64 glass rounded-3xl overflow-hidden relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-10 group-hover:opacity-100 transition-opacity">🚀</div>
               </div>
               <div className="h-48 glass rounded-3xl overflow-hidden relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 to-transparent" />
                   <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-10 group-hover:opacity-100 transition-opacity">⚡</div>
               </div>
             </div>
             <div className="space-y-4">
               <div className="h-48 glass rounded-3xl overflow-hidden relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/20 to-transparent" />
                   <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-10 group-hover:opacity-100 transition-opacity">🎨</div>
               </div>
               <div className="h-64 glass rounded-3xl overflow-hidden relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-transparent" />
                   <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-10 group-hover:opacity-100 transition-opacity">💻</div>
               </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const skills = [
  { name: 'Web Development', icon: <Code />, level: 'Advanced' },
  { name: 'UI/UX Design', icon: <Palette />, level: 'Professional' },
  { name: 'Hosting Management', icon: <Server />, level: 'Master' },
  { name: 'JavaScript', icon: <Cpu />, level: 'Expert' },
  { name: 'HTML/CSS', icon: <Globe />, level: 'Expert' },
  { name: 'Server Setup', icon: <Shield />, level: 'Advanced' },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-white/[0.02]">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">My <span className="text-neon-purple">Expertise</span></h2>
          <p className="text-white/40 max-w-2xl mx-auto italic">Mastering the tools of the modern web to build premium digital assets.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group glass p-8 rounded-3xl hover:glow-purple transition-all border-white/5 hover:border-neon-purple/50"
            >
              <div className="text-neon-purple mb-6 group-hover:scale-110 transition-transform">
                {typeof skill.icon === 'string' ? skill.icon : skill.icon}
              </div>
              <h3 className="text-2xl font-bold mb-2">{skill.name}</h3>
              <div className="flex items-center justify-between">
                <span className="text-white/40 text-sm">{skill.level}</span>
                <div className="h-1.5 w-24 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '85%' }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-neon-purple"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const services = [
  { 
    title: 'Website Development', 
    desc: 'High-performance, modern web applications built with the latest technologies.',
    icon: <Zap />
  },
  { 
    title: 'Hosting Services', 
    desc: 'Premium managed hosting solutions with 99.9% uptime guarantee.',
    icon: <Server />
  },
  { 
    title: 'Portfolio Design', 
    desc: 'Personalized premium portfolios that make a lasting impression.',
    icon: <Palette />
  },
  { 
    title: 'Business Websites', 
    desc: 'Complete digital solutions for businesses ready to scale.',
    icon: <Globe />
  },
  { 
    title: 'Premium UI Design', 
    desc: 'World-class user interfaces designed for maximum engagement.',
    icon: <Rocket />
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What I <span className="text-neon-blue">Offer</span></h2>
            <p className="text-white/40 text-lg">Comprehensive digital services designed to take your brand to the next level.</p>
          </div>
          <a href="#contact" className="text-neon-blue font-bold flex items-center gap-2 hover:underline">
            View All Services <Rocket size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[2.5rem] relative overflow-hidden group hover:-translate-y-2 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10 -mr-16 -mt-16 group-hover:bg-neon-blue/20 transition-colors" 
                   style={{ background: 'radial-gradient(circle, var(--color-neon-blue) 0%, transparent 70%)' }} />
              
              <div className="bg-neon-blue/10 p-4 rounded-2xl w-fit mb-8 group-hover:scale-110 transition-transform">
                <div className="text-neon-blue">{service.icon}</div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-white/40 leading-relaxed mb-8">{service.desc}</p>
              
              <button className="flex items-center gap-2 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

