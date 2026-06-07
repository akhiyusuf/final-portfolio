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
    <section id="pricing" className="py-24 relative">
      {/* Background 3D Object */}
      <motion.img 
        src="/pricing-art-3d.png" 
        alt="Abstract 3D Crystal" 
        animate={{ y: [-15, 15, -15], rotate: [0, -15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 md:top-24 -right-8 md:-right-[20vw] w-[200px] h-[200px] md:w-[800px] md:h-[800px] object-contain opacity-100 z-0 pointer-events-none drop-shadow-[0_0_20px_rgba(0,0,0,0.5)] md:drop-shadow-[0_0_50px_rgba(0,0,0,0.5)]" 
      />

      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8 relative z-10 px-2 md:px-0">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-[0.2em] font-medium mb-6">
            Engagement Model
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight mb-6">
            The Iron <span className="text-muted">Triangle.</span>
          </h2>
          <p className="text-muted font-light leading-relaxed">
            I don't believe in hidden costs. Pricing depends on your specific needs and priorities. Select a service below to see how constraints affect the final outcome.
          </p>
        </div>

        {/* Dropdown Selector for Skills */}
        <div className="relative z-20 min-w-[280px]">
          <label className="text-xs font-mono text-muted uppercase tracking-wider mb-2 block">Select Service:</label>
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-full double-bezel text-left group"
          >
            <div className="double-bezel-inner px-6 py-4 flex items-center justify-between bg-white/5 group-hover:bg-white/10 transition-colors">
              <span className="font-medium text-white">{activeSkill.name}</span>
              <ChevronDown className={`w-4 h-4 text-white transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
            </div>
          </button>
          
          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 mt-2 double-bezel bg-background/90 backdrop-blur-xl"
              >
                <div className="double-bezel-inner py-2 flex flex-col">
                  {skills.map(skill => (
                    <button
                      key={skill.id}
                      onClick={() => { setActiveSkillId(skill.id); setDropdownOpen(false); }}
                      className={`px-6 py-3 text-left hover:bg-white/5 transition-colors ${activeSkillId === skill.id ? "text-white" : "text-muted"}`}
                    >
                      <div className="font-medium">{skill.name}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="relative h-[480px] md:h-auto md:grid md:grid-cols-3 md:gap-6 mt-8 md:mt-0 w-full max-w-sm mx-auto md:max-w-none">
        {baseStrategies.map((strat, i) => {
          const Icon = strat.icon
          const activeIndex = baseStrategies.findIndex(s => s.id === activeStrategyId)
          let offset = i - activeIndex
          if (offset < 0) offset += baseStrategies.length
          const isActive = activeStrategyId === strat.id
          const detail = strategyData[activeSkillId][strat.id]
          
          // offset 0 is active, offset 1 is next (right), offset 2 is prev (left)
          const isMobileNext = offset === 1
          const isMobilePrev = offset === 2
          
          return (
            <motion.div
              key={strat.id}
              initial={false}
              animate={{ 
                x: isActive ? 0 : isMobileNext ? 30 : -30,
                y: isActive ? 0 : 20, 
                scale: isActive ? 1 : 0.95,
                rotateZ: isActive ? 0 : isMobileNext ? 4 : -4,
                zIndex: 30 - offset
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                // If it's active and clicked, cycle to next. If not active, make it active.
                if (isActive) {
                  const nextIndex = (activeIndex + 1) % baseStrategies.length
                  setActiveStrategyId(baseStrategies[nextIndex].id)
                } else {
                  setActiveStrategyId(strat.id)
                }
              }}
              className={`absolute top-0 left-0 right-0 md:static cursor-pointer md:!transform-none md:!transition-transform duration-500 ${isActive ? 'md:scale-105 md:z-10' : 'md:scale-100 md:opacity-60 md:hover:opacity-100'}`}
            >
              <div className={`double-bezel h-[400px] md:h-full transition-colors duration-500`}>
                <div className={`double-bezel-inner h-full p-8 md:p-10 bg-gradient-to-br ${isActive ? strat.activeColor : strat.color} backdrop-blur-2xl relative overflow-hidden group transition-all duration-500`}>
                  
                  <div className={`w-12 h-12 rounded-full border flex items-center justify-center mb-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? "border-white/30 bg-white/10 scale-110" : "border-white/10 bg-white/5"}`}>
                    <Icon className="w-5 h-5 text-white" strokeWidth={1.5} />
                  </div>

                  <h3 className="text-xl font-display font-medium mb-3">{strat.title}</h3>
                  <div className="h-20 mb-8">
                    <p className="text-sm text-muted font-light line-clamp-3">{detail.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {strat.tags.map(tag => (
                      <span key={tag} className={`px-2 py-1 rounded text-xs transition-colors ${isActive ? "bg-white/20 text-white" : "bg-white/10 text-white/80"}`}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs font-mono text-muted uppercase tracking-wider block mb-1">Pricing</span>
                      <p className={`font-medium ${isActive ? "text-white" : "text-muted"}`}>{detail.price}</p>
                    </div>
                    <div>
                      <span className="text-xs font-mono text-muted uppercase tracking-wider block mb-1">Timeline</span>
                      <p className={`font-medium ${isActive ? "text-white" : "text-muted"}`}>{detail.timeline}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
