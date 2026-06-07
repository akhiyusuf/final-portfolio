import { motion } from 'framer-motion'
import { Mail, GitBranch, Globe, ExternalLink } from 'lucide-react'

export function Contact() {
  return (
    <section id="contact" className="py-24 mb-24 relative">
      {/* 3D Object */}
      <motion.img 
        src="/contact-art-3d.png" 
        alt="Abstract 3D Orb" 
        animate={{ y: [-15, 15, -15], rotate: [0, 15, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-4 -left-4 md:-left-32 md:-top-32 w-[150px] h-[150px] md:w-[400px] md:h-[400px] object-contain opacity-100 z-20 pointer-events-none drop-shadow-[0_0_20px_rgba(0,0,0,0.5)] md:drop-shadow-[0_0_50px_rgba(0,0,0,0.5)]" 
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="double-bezel relative z-10"
      >
        <div className="double-bezel-inner p-8 md:p-24 flex flex-col items-center text-center relative overflow-hidden backdrop-blur-3xl bg-black/60">
          
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/[0.05] via-transparent to-transparent pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-[0.2em] font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Accepting New Clients
          </div>
          
          <h2 className="text-4xl md:text-7xl font-display font-medium tracking-tighter mb-8 leading-[1.1]">
            Let's build <br className="md:hidden" />
            <span className="text-muted">together.</span>
          </h2>

          <p className="text-lg text-muted max-w-xl mx-auto font-light mb-12">
            Ready to elevate your digital presence or automate your workflows? I'm currently taking on select projects.
          </p>

          <a 
            href="mailto:hello@example.com" 
            className="group relative inline-flex items-center gap-4 bg-white text-black px-10 py-5 rounded-full font-medium hover:scale-[0.98] transition-all duration-300"
          >
            Start a Conversation
            <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-[1px] group-hover:scale-105">
              <Mail className="w-4 h-4" strokeWidth={1.5} />
            </div>
          </a>

          <div className="mt-24 pt-12 border-t border-white/5 w-full flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-sm text-muted">
              © {new Date().getFullYear()} Vanguard. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-muted hover:text-white transition-colors"><GitBranch className="w-5 h-5" strokeWidth={1.5} /></a>
              <a href="#" className="text-muted hover:text-white transition-colors"><Globe className="w-5 h-5" strokeWidth={1.5} /></a>
              <a href="#" className="text-muted hover:text-white transition-colors"><ExternalLink className="w-5 h-5" strokeWidth={1.5} /></a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
