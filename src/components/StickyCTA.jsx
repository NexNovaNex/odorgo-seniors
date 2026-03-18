import { useState, useEffect } from 'react'
import { ShieldCheck } from 'lucide-react'

export default function StickyCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 600)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`sticky-cta ${visible ? 'visible' : ''}`}>
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
        <div className="hidden sm:flex items-center gap-3 text-cream/80">
          <ShieldCheck className="w-5 h-5 text-clay/70 flex-shrink-0" />
          <span className="text-sm font-medium">60-Day Money-Back Guarantee</span>
        </div>
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <span className="hidden md:block text-cream font-heading font-semibold text-lg whitespace-nowrap">
            From <span className="line-through text-cream/80">$79.99</span>{' '}
            <span className="text-clay">$59.99</span>
          </span>
          <a
            href="#pricing"
            className="flex-1 sm:flex-none inline-flex items-center justify-center px-8 py-3.5 bg-clay text-white font-heading font-bold text-base rounded-xl hover:bg-clay-light transition-all animate-pulse-glow whitespace-nowrap"
          >
            Freshen My Home Now
          </a>
        </div>
      </div>
    </div>
  )
}
