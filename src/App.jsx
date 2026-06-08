import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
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
          className="absolute -top-1/4 -left-1/4 w-[50vw] h-[50vw] bg-[radial-gradient(circle,rgba(2,44,34,0.3)_0%,transparent_60%)] rounded-full will-change-transform" 
        />
        <motion.div 
          animate={{ 
            x: ["0%", "-10%", "10%", "0%"],
            y: ["0%", "10%", "-10%", "0%"],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -right-1/4 w-[60vw] h-[60vw] bg-[radial-gradient(circle,rgba(49,46,129,0.3)_0%,transparent_60%)] rounded-full will-change-transform" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 0.8, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-[radial-gradient(circle,rgba(88,28,135,0.15)_0%,transparent_60%)] rounded-full will-change-transform" 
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
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <>
      {/* Floating Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-6 bg-transparent">
        <div className="mx-auto max-w-7xl">
          <div className="double-bezel backdrop-blur-md">
            <div className="double-bezel-inner px-6 md:px-8 py-4 flex items-center justify-between">
              {/* Logo text placeholder */}
              <a href="#" className="flex items-center gap-2 group">
                <span className="font-display text-lg md:text-xl font-bold tracking-wider uppercase text-white group-hover:text-muted transition-colors">
                  Vanguard<span className="text-white/40">™</span>
                </span>
              </a>

              {/* Desktop Menu Links */}
              <div className="hidden md:flex items-center gap-8">
                <div className="flex gap-8">
                  {navLinks.map(link => (
                    <a 
                      key={link.name} 
                      href={link.href} 
                      className="text-sm font-mono tracking-widest text-muted hover:text-white transition-colors relative py-1 group/link"
                    >
                      {link.name}
                      <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover/link:w-full" />
                    </a>
                  ))}
                </div>
                <div className="h-4 w-[1px] bg-white/10" />
                <a 
                  href="#contact" 
                  className="px-4 py-1.5 rounded-full border border-white/15 hover:border-white text-xs font-mono tracking-wider transition-colors bg-white/5 hover:bg-white/10"
                >
                  Start Project
                </a>
              </div>

              {/* Hamburger Button */}
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors cursor-pointer z-50 relative"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4 text-white" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/98 backdrop-blur-lg z-40 md:hidden flex flex-col justify-center px-8"
          >
            {/* Ambient subtle glow inside drawer */}
            <div className="absolute top-1/4 left-1/4 w-[60vw] h-[60vw] bg-[radial-gradient(circle,rgba(2,44,34,0.3)_0%,transparent_60%)] rounded-full pointer-events-none" />
            
            <nav className="flex flex-col gap-8 relative z-10">
              <span className="text-[10px] font-mono text-muted uppercase tracking-widest block mb-4">Navigation</span>
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-3xl font-display font-medium tracking-tight text-white hover:text-muted transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.3 }}
                className="mt-8 pt-8 border-t border-white/10 flex flex-col gap-4"
              >
                <span className="text-[10px] font-mono text-muted uppercase tracking-widest block">Get In Touch</span>
                <a href="mailto:hello@vanguard.studio" className="text-lg font-mono text-white hover:underline">
                  hello@vanguard.studio
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
