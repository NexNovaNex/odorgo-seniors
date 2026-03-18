import { useState, useEffect } from 'react'
import { Wind, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-charcoal/90 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <Wind className="w-7 h-7 text-clay transition-transform group-hover:rotate-12" />
          <span className="font-heading font-bold text-xl text-cream tracking-tight">
            Odor<span className="text-clay">Go</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-base text-cream/80 hover:text-clay transition-colors">How It Works</a>
          <a href="#results" className="text-base text-cream/80 hover:text-clay transition-colors">Results</a>
          <a href="#pricing" className="text-base text-cream/80 hover:text-clay transition-colors">Pricing</a>
          <a href="#faq" className="text-base text-cream/80 hover:text-clay transition-colors">FAQ</a>
          <a href="#pricing" className="px-6 py-3 bg-clay text-white font-heading font-semibold text-base rounded-xl hover:bg-clay-light transition-all">
            Clear My Air
          </a>
        </div>

        <button
          className="md:hidden text-cream/80"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-charcoal/95 backdrop-blur-xl border-t border-white/5 px-6 py-6 space-y-4">
          <a href="#how-it-works" className="block text-cream/90 hover:text-clay" onClick={() => setMobileOpen(false)}>How It Works</a>
          <a href="#results" className="block text-cream/90 hover:text-clay" onClick={() => setMobileOpen(false)}>Results</a>
          <a href="#pricing" className="block text-cream/90 hover:text-clay" onClick={() => setMobileOpen(false)}>Pricing</a>
          <a href="#faq" className="block text-cream/90 hover:text-clay" onClick={() => setMobileOpen(false)}>FAQ</a>
          <a href="#pricing" className="block w-full text-center px-5 py-3 bg-clay text-charcoal font-heading font-semibold rounded-lg" onClick={() => setMobileOpen(false)}>
            Clear My Air
          </a>
        </div>
      )}
    </nav>
  )
}
