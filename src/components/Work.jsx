import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const projects = [
  {
    title: "AI-Powered CRM",
    category: "Full Stack & AI Agents",
    description: "Built a fully autonomous CRM that drafts emails, manages leads, and schedules meetings using custom LangChain agents and React.",
    span: "col-span-1 md:col-span-8 row-span-2",
    theme: "bg-white/[0.02]",
    image: "/ai-crm.png"
  },
  {
    title: "Vanguard Design System",
    category: "Web Product Design",
    description: "A comprehensive design system for financial dashboards.",
    span: "col-span-1 md:col-span-4",
    theme: "bg-white/[0.04]",
    image: "/design-system.png"
  },
  {
    title: "Immersive E-Commerce",
    category: "Frontend Development",
    description: "A WebGL-powered shopping experience with 60fps animations.",
    span: "col-span-1 md:col-span-4",
    theme: "bg-white/[0.01]",
    image: "/ecommerce.png"
  }
]

export function Work() {
  const [activeIndex, setActiveIndex] = useState(0)
  const carouselRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    // Only auto-play on mobile/tablet or when not hovered
    if (isHovered || window.innerWidth >= 768) return
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % projects.length
        if (carouselRef.current) {
           const width = carouselRef.current.offsetWidth
           carouselRef.current.scrollTo({ left: next * width, behavior: 'smooth' })
        }
        return next
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [isHovered])

  const handleScroll = () => {
    if (!carouselRef.current) return
    const scrollLeft = carouselRef.current.scrollLeft
    const width = carouselRef.current.offsetWidth
    const index = Math.round(scrollLeft / width)
    if (index !== activeIndex) {
      setActiveIndex(index)
    }
  }

  return (
    <section id="work" className="py-24 relative">

      <div className="mb-16 relative z-10">
        <div className="flex items-center gap-3 mb-12">
          <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-[0.2em] font-medium text-white/60">
            Selected Works
          </div>
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight mb-4">
          Craft & <span className="text-muted">Code.</span>
        </h2>
        <p className="text-muted font-light max-w-md">
          This is where all previous works live. A collection of digital experiences engineered with precision.
        </p>
      </div>

      <div 
        ref={carouselRef}
        onScroll={handleScroll}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
        className="md:grid md:grid-cols-12 md:gap-6 flex overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar gap-4 pb-8 md:pb-0"
      >
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`${project.span} min-w-[85vw] md:min-w-0 snap-center shrink-0 group cursor-pointer`}
          >
            <div className="double-bezel h-full w-full group">
              <div className={`double-bezel-inner h-full w-full p-8 md:p-10 flex flex-col justify-between min-h-[400px] md:min-h-[400px] ${project.theme} backdrop-blur-3xl relative overflow-hidden transition-colors duration-500 hover:bg-white/[0.08]`}>
                
                <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity duration-700 mix-blend-screen" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                <div className="flex justify-between items-start z-10 relative">
                  <span className="text-xs font-mono text-muted uppercase tracking-wider">{project.category}</span>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                    <ArrowRight className="w-4 h-4 text-white" strokeWidth={1} />
                  </div>
                </div>

                <div className="z-10 mt-16">
                  <h3 className="text-2xl md:text-3xl font-display font-medium mb-4 group-hover:translate-x-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">{project.title}</h3>
                  <p className="text-muted font-light max-w-md group-hover:translate-x-2 transition-transform duration-500 delay-75 ease-[cubic-bezier(0.16,1,0.3,1)]">{project.description}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile Carousel Dots */}
      <div className="flex md:hidden justify-center gap-2 mt-4">
        {projects.map((_, i) => (
          <div 
            key={i} 
            className={`h-1.5 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-6 bg-white/80' : 'w-1.5 bg-white/20'}`}
          />
        ))}
      </div>
    </section>
  )
}
