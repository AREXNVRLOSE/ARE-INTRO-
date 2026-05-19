import { motion } from 'motion/react';
import { ExternalLink, Github, Instagram, Twitter, MessageCircle, Server, Shield, Zap, Send, Phone } from 'lucide-react';

const projects = [
  { title: 'Titan Hosting Core', category: 'Infrastructure & DevOps', tag: 'Enterprise' },
  { title: 'Lumina Design System', category: 'UI/UX Visual Language', tag: 'Design' },
  { title: 'Vortex CMS', category: 'Content Management', tag: 'Fullstack' },
  { title: 'Zenith Cloud Engine', category: 'Server Architecture', tag: 'Cloud' },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 relative">
       <div className="mx-auto max-w-7xl">
         <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Selected <span className="text-neon-pink">Projects</span></h2>
            <p className="text-white/40">A showcase of premium digital experiences crafted with precision.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative h-[400px] rounded-[2rem] overflow-hidden glass border-white/5"
              >
                 <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-transparent z-10" />
                 
                 {/* Fake project card image */}
                 <div className="absolute inset-0 bg-white/5 group-hover:scale-110 transition-transform duration-700">
                    <div className={`w-full h-full bg-gradient-to-tr ${idx % 2 === 0 ? 'from-neon-blue/20' : 'from-neon-purple/20'} to-transparent`} />
                 </div>

                 <div className="absolute top-8 left-8 z-20">
                    <span className="px-3 py-1 rounded-full glass text-[10px] uppercase font-bold tracking-widest text-neon-blue border-neon-blue/20">
                      {project.tag}
                    </span>
                 </div>

                 <div className="absolute bottom-8 left-8 right-8 z-20">
                    <p className="text-white/40 text-sm mb-2">{project.category}</p>
                    <h3 className="text-3xl font-bold mb-6">{project.title}</h3>
                    <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="h-10 w-10 flex items-center justify-center rounded-full glass hover:bg-neon-blue/20 border-white/10">
                          <ExternalLink size={18} className="text-white" />
                       </button>
                       <button className="h-10 w-10 flex items-center justify-center rounded-full glass hover:bg-white/10 border-white/10">
                          <Github size={18} className="text-white" />
                       </button>
                    </div>
                 </div>
              </motion.div>
            ))}
         </div>
       </div>
    </section>
  );
}

export function Hosting() {
  return (
    <section id="hosting" className="py-24 px-6 relative overflow-hidden">
      <div 
        className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 opacity-20 rounded-full" 
        style={{ background: 'radial-gradient(circle, var(--color-neon-blue) 0%, transparent 70%)' }}
      />
      
      <div className="mx-auto max-w-7xl glass rounded-[3rem] p-12 md:p-20 relative border-neon-blue/20 overflow-hidden">
         {/* Background pattern */}
         <div className="absolute top-0 right-0 p-8 opacity-5">
            <Server size={300} />
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
               <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">
                  AREX <span className="text-neon-blue">HOSTING</span>
               </h2>
               <p className="text-xl text-white/60 mb-10 leading-relaxed max-w-xl">
                  Providing fast, secure and reliable hosting solutions. We don't just host websites; we power digital empires with enterprise-grade hardware.
               </p>

               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                  {[
                    { icon: <Shield className="text-neon-green text-green-400" />, text: 'DDoS Protection' },
                    { icon: <Zap className="text-neon-blue" />, text: '99.9% Uptime' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                       <div className="p-3 rounded-xl bg-white/5">{item.icon}</div>
                       <span className="font-bold text-white/80">{item.text}</span>
                    </div>
                  ))}
               </div>

               <div className="flex flex-wrap gap-4">
                  <motion.a 
                    href="https://t.me/AREX_OWNER"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-neon-blue text-black font-black px-8 py-4 rounded-full glow-blue"
                  >
                    BUY HOSTING
                  </motion.a>
                  <motion.a 
                    href="https://t.me/AREX_OWNER"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="glass border-white/20 text-white font-bold px-8 py-4 rounded-full flex items-center gap-2"
                  >
                    <MessageCircle size={20} />
                    LIVE SUPPORT
                  </motion.a>
               </div>
            </motion.div>

            <motion.div
               animate={{ y: [0, -15, 0] }}
               transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
               className="hidden lg:block relative"
            >
               <div className="glass p-1 rounded-3xl overflow-hidden scale-110">
                  <div className="bg-black/40 p-8 rounded-[1.4rem]">
                     <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="flex items-center justify-between p-4 glass rounded-xl border-white/5">
                             <div className="flex items-center gap-4">
                                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-xs font-mono text-white/40">Node-{i}.arex.cloud</span>
                             </div>
                             <span className="text-xs font-mono text-neon-blue">ACTIVE</span>
                          </div>
                        ))}
                     </div>
                  </div>
               </div>
            </motion.div>
         </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="mx-auto max-w-7xl">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
               <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's <span className="text-neon-blue">connect</span></h2>
               <p className="text-white/40 text-lg mb-10">Have a project in mind? Reach out and let's build something extraordinary together.</p>

               <div className="space-y-8">
                  {[
                    { icon: <Send />, title: 'Telegram', value: '@AREX_OWNER', link: 'https://t.me/AREX_OWNER' },
                    { icon: <Phone />, title: 'WhatsApp', value: '8979785907', link: 'https://wa.me/918979785907' },
                    { icon: <MessageCircle />, title: 'Chat', value: 'Live Support (24/7)', link: 'https://t.me/AREX_OWNER' },
                  ].map((item, idx) => (
                    <a 
                      key={idx} 
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-6 group cursor-pointer"
                    >
                       <div className="h-14 w-14 rounded-2xl glass flex items-center justify-center text-neon-blue group-hover:glow-blue transition-all">
                          {item.icon}
                       </div>
                       <div>
                          <p className="text-white/40 text-sm">{item.title}</p>
                          <p className="text-xl font-bold group-hover:text-neon-blue transition-colors">{item.value}</p>
                       </div>
                    </a>
                  ))}
               </div>
            </div>

            <div className="glass p-10 rounded-[2.5rem] border-white/5">
               <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-xs uppercase font-bold text-white/40 ml-2">Name</label>
                        <input type="text" className="w-full glass rounded-2xl px-6 py-4 focus:border-neon-blue outline-none transition-colors border-white/10" placeholder="John Doe" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs uppercase font-bold text-white/40 ml-2">Email</label>
                        <input type="email" className="w-full glass rounded-2xl px-6 py-4 focus:border-neon-blue outline-none transition-colors border-white/10" placeholder="john@example.com" />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs uppercase font-bold text-white/40 ml-2">Message</label>
                     <textarea rows={4} className="w-full glass rounded-2xl px-6 py-4 focus:border-neon-blue outline-none transition-colors border-white/10 resize-none" placeholder="How can I help you?"></textarea>
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-white text-black font-black py-5 rounded-2xl hover:glow-blue transition-all"
                  >
                    SEND MESSAGE
                  </motion.button>
               </form>
            </div>
         </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
       <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
             <div className="font-display text-2xl font-bold">
                A<span className="text-neon-blue">R</span>EX
             </div>

             <div className="flex gap-6">
                {[
                  { icon: <Github size={20} />, href: '#' },
                  { icon: <Twitter size={20} />, href: '#' },
                  { icon: <Instagram size={20} />, href: '#' },
                ].map((social, idx) => (
                  <a key={idx} href={social.href} className="text-white/40 hover:text-white transition-colors">
                     {social.icon}
                  </a>
                ))}
             </div>
          </div>
          
          <div className="text-center md:text-left pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-4">
             <p className="text-white/20 text-sm">© 2024 AREX Portfolio. Built with precision.</p>
             <div className="flex gap-8 justify-center">
                <a href="#" className="text-white/20 text-sm hover:text-white">Privacy Policy</a>
                <a href="#" className="text-white/20 text-sm hover:text-white">Terms of Service</a>
             </div>
          </div>
       </div>
    </footer>
  );
}
