import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'

export function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[100dvh] flex items-center justify-center pt-32"
    >
      <motion.div 
        style={{ y, opacity }}
        className="w-full flex flex-col md:flex-row items-center justify-between gap-16 relative"
      >
        <div className="flex-1 space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-[0.2em] font-medium mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              Available for new projects
            </div>
            
            <h1 className="text-5xl md:text-8xl font-display font-medium tracking-tighter leading-[1.1] mb-6">
              Engineering <br />
              <span className="text-muted">Experiences.</span>
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-muted max-w-xl font-light leading-relaxed"
          >
            I build elite digital products. Bridging the gap between 
            <span className="text-white"> frontend development</span>, 
            <span className="text-white"> web product design</span>, and 
            <span className="text-white"> AI automation</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-6"
          >
            <a href="#work" className="group relative inline-flex items-center gap-4 bg-white text-black px-8 py-4 rounded-full font-medium hover:scale-[0.98] transition-all duration-300">
              View Work
              <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-[1px] group-hover:scale-105">
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </div>
            </a>
          </motion.div>
        </div>

        <motion.img 
          src="/hero-art-3d.png" 
          alt="Abstract 3D Art" 
          animate={{ y: [-15, 15, -15], rotate: [0, 15, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -right-4 md:-right-12 md:-top-48 w-[150px] h-[150px] md:w-[400px] md:h-[400px] object-contain opacity-100 z-30 pointer-events-none will-change-transform" 
        />
      </motion.div>
    </section>
  )
}
