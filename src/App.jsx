import { motion, useScroll, useSpring } from 'framer-motion'
import { Hero } from './components/Hero'
import { Work } from './components/Work'
import { Pricing } from './components/Pricing'
import { Contact } from './components/Contact'

function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <div className="relative min-h-screen bg-background overflow-hidden selection:bg-white/20">
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-white z-50 origin-left"
        style={{ scaleX }}
      />
      
      {/* Background Mesh & Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Subtle Ethereal Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_60%,transparent_100%)]" />
        
        {/* Animated Orbs */}
        <motion.div 
          animate={{ 
            x: ["0%", "10%", "-5%", "0%"],
            y: ["0%", "-10%", "5%", "0%"],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[50vw] h-[50vw] bg-emerald-900/10 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            x: ["0%", "-10%", "10%", "0%"],
            y: ["0%", "10%", "-10%", "0%"],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -right-1/4 w-[60vw] h-[60vw] bg-indigo-900/10 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 0.8, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-purple-900/5 rounded-full blur-[150px]" 
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
        <Navbar />
        <main className="flex flex-col gap-32 pb-32">
          <Hero />
          <Work />
          <Pricing />
          <Contact />
        </main>
      </div>
    </div>
  )
}

function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="double-bezel backdrop-blur-xl">
        <div className="double-bezel-inner px-6 py-3 flex items-center gap-8">
          <a href="#" className="text-sm font-medium hover:text-white/70 transition-colors">Vanguard</a>
          <div className="h-4 w-[1px] bg-white/10" />
          <div className="flex gap-6">
            <a href="#work" className="text-sm text-muted hover:text-white transition-colors">Work</a>
            <a href="#pricing" className="text-sm text-muted hover:text-white transition-colors">Pricing</a>
            <a href="#contact" className="text-sm text-muted hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default App
