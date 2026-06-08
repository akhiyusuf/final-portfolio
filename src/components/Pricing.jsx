import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Diamond, Clock, ChevronDown } from 'lucide-react'

const skills = [
  { id: 'frontend', name: 'Frontend Development' },
  { id: 'design', name: 'Web Product Design' },
  { id: 'ai', name: 'AI Automation' }
]

const strategyData = {
  frontend: {
    premium: { description: "Flawless execution. 60fps animations, WebGL, custom shaders. Designed for award-winning launches.", price: "$15k - $30k+", timeline: "3-6 weeks" },
    methodical: { description: "Clean architecture, fully accessible, meticulously tested. Perfection takes time.", price: "$5k - $12k", timeline: "8-14 weeks" },
    mvp: { description: "Standard components, minimal custom animations. Fast to market.", price: "$2k - $4k", timeline: "1-2 weeks" }
  },
  design: {
    premium: { description: "Bespoke design systems, 3D assets, custom iconography. Agency-tier creative direction.", price: "$10k - $25k+", timeline: "2-4 weeks" },
    methodical: { description: "Comprehensive research, extensive wireframing, robust component libraries.", price: "$4k - $9k", timeline: "6-10 weeks" },
    mvp: { description: "Template adaptation, basic style guide, essential views. Quick visual validation.", price: "$1.5k - $3k", timeline: "1-2 weeks" }
  },
  ai: {
    premium: { description: "Custom fine-tuning, complex multi-agent orchestration, seamless API integrations.", price: "$20k - $50k+", timeline: "4-8 weeks" },
    methodical: { description: "Reliable RAG pipelines, thorough prompt engineering, safe failovers.", price: "$8k - $18k", timeline: "10-16 weeks" },
    mvp: { description: "Basic wrapper integrations, simple prompt templates. Immediate AI capabilities.", price: "$3k - $6k", timeline: "2-3 weeks" }
  }
}

const baseStrategies = [
  {
    id: "premium",
    title: "Premium & Expedited",
    icon: Diamond,
    tags: ["Fast", "High Quality"],
    color: "from-white/10 to-white/5",
    activeColor: "from-blue-500/20 to-purple-500/10"
  },
  {
    id: "methodical",
    title: "Methodical Craft",
    icon: Clock,
    tags: ["Affordable", "High Quality"],
    color: "from-white/5 to-transparent",
    activeColor: "from-emerald-500/20 to-teal-500/10"
  },
  {
    id: "mvp",
    title: "MVP Sprint",
    icon: Zap,
    tags: ["Fast", "Cheap"],
    color: "from-white/5 to-transparent",
    activeColor: "from-orange-500/20 to-red-500/10"
  }
]

export function Pricing() {
  const [activeSkillId, setActiveSkillId] = useState(skills[0].id)
  const [activeStrategyId, setActiveStrategyId] = useState(baseStrategies[0].id)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const activeSkill = skills.find(s => s.id === activeSkillId)

  return (
    <section id="pricing" className="py-24 relative overflow-visible">

      <div className="mb-12 md:mb-20 flex flex-col gap-10 relative z-50 px-2 md:px-0">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight mb-6">
            The Iron <span className="text-muted">Triangle.</span>
          </h2>
          <p className="text-muted font-light leading-relaxed text-sm md:text-base">
            I don't believe in hidden costs. Pricing depends on your specific needs and priorities. Select a service below to see how constraints affect the final outcome.
          </p>
        </div>

        {/* Dropdown Selector for Skills - More compact and beautifully detailed */}
        <div className="relative z-50 w-[220px] md:w-[280px]">
          <label className="text-[10px] font-mono text-muted uppercase tracking-widest mb-3 block">Select Service</label>
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-full text-left group relative cursor-pointer"
          >
            <div className="px-5 py-3.5 rounded-full flex items-center justify-between bg-white text-black transition-all duration-300">
              <span className="font-mono text-xs tracking-wide font-medium">{activeSkill.name}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-all duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
            </div>
          </button>
          
          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-full left-0 right-0 mt-2 bg-white z-50 shadow-2xl rounded-2xl overflow-hidden"
              >
                <div className="py-1.5 flex flex-col bg-white">
                  {skills.map(skill => (
                    <button
                      key={skill.id}
                      onClick={() => { setActiveSkillId(skill.id); setDropdownOpen(false); }}
                      className={`px-5 py-3 text-left hover:bg-black/5 transition-all duration-200 flex items-center justify-between group cursor-pointer text-black`}
                    >
                      <span className={`font-mono text-xs tracking-wide transition-colors ${activeSkillId === skill.id ? "font-bold" : "text-black/70 group-hover:text-black"}`}>
                        {skill.name}
                      </span>
                      {activeSkillId === skill.id && (
                        <div className="w-1.5 h-1.5 rounded-full bg-black" />
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Pricing Cards Container - Bento Grid (vertically stacked on mobile, 2-columns on desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-12 md:mt-0 w-full relative z-10">
        {baseStrategies.map((strat, i) => {
          const Icon = strat.icon
          const isActive = activeStrategyId === strat.id
          const detail = strategyData[activeSkillId][strat.id]
          
          return (
            <div
              key={strat.id}
              onClick={() => setActiveStrategyId(strat.id)}
              className={`w-full cursor-pointer transition-all duration-500 ${strat.id === 'premium' ? 'md:col-span-2' : 'md:col-span-1'} ${isActive ? 'scale-[0.99] md:scale-[1.02] md:z-20' : 'md:scale-100 md:z-10'} relative`}
            >
              {strat.id === 'premium' && (
                <motion.img 
                  src="/pricing-art-3d.png" 
                  alt="Abstract 3D Crystal" 
                  animate={{ y: [-15, 15, -15], rotate: [0, 15, 0] }}
                  transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-20 -right-4 md:-right-12 md:-top-48 w-[150px] h-[150px] md:w-[400px] md:h-[400px] object-contain opacity-100 z-30 pointer-events-none will-change-transform" 
                />
              )}
              <div className={`double-bezel h-auto md:h-full transition-all duration-500 ${isActive ? "shadow-[0_20px_50px_rgba(255,255,255,0.05)] grayscale-0" : "grayscale hover:grayscale-0"}`}>
                <div className={`double-bezel-inner h-full p-8 md:p-10 bg-gradient-to-br ${isActive ? strat.activeColor : "from-white/[0.03] to-white/[0.01]"} backdrop-blur-md relative overflow-hidden group transition-all duration-500 flex flex-col justify-between ${strat.id === 'premium' ? 'min-h-[380px] md:min-h-[400px]' : 'min-h-[380px] md:min-h-[440px]'}`}>
                  
                  <div>
                    <div className={`w-11 h-11 rounded-full border flex items-center justify-center mb-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? "border-white/30 bg-white/10 scale-105 shadow-[0_0_20px_rgba(255,255,255,0.1)]" : "border-white/10 bg-white/5"}`}>
                      <Icon className={`w-4.5 h-4.5 transition-colors ${isActive ? "text-white" : "text-muted"}`} strokeWidth={1.5} />
                    </div>

                    <h3 className="text-lg md:text-2xl font-display font-medium tracking-tight mb-4 text-white">
                      {strat.title}
                    </h3>
                    
                    <p className="text-xs md:text-sm text-muted font-light leading-relaxed mb-6 line-clamp-3">
                      {detail.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-8">
                      {strat.tags.map(tag => (
                        <span key={tag} className={`px-2 py-0.5 rounded-full text-[9px] font-mono tracking-wider transition-colors ${isActive ? "bg-white/15 text-white border border-white/20" : "bg-white/5 text-muted border border-white/5"}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 border-t border-white/10 grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[9px] font-mono text-muted/60 uppercase tracking-widest block mb-1">Pricing</span>
                      <p className={`text-lg md:text-2xl font-display font-bold tracking-tight ${isActive ? "text-white" : "text-muted"}`}>{detail.price}</p>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-muted/60 uppercase tracking-widest block mb-1">Timeline</span>
                      <p className={`text-lg md:text-2xl font-display font-bold tracking-tight ${isActive ? "text-white" : "text-muted"}`}>{detail.timeline}</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

