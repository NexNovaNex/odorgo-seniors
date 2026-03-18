import { Wind } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 pb-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Wind className="w-5 h-5 text-clay" />
            <span className="font-heading font-bold text-cream">
              Odor<span className="text-clay">Go</span>
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-cream/90">
            <a href="#" className="hover:text-cream/80 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cream/80 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-cream/80 transition-colors">Contact</a>
            <a href="#" className="hover:text-cream/80 transition-colors">Shipping</a>
          </div>

          <p className="text-cream/80 text-xs">
            &copy; {new Date().getFullYear()} OdorGo. All rights reserved.
          </p>
        </div>

        <p className="text-center text-cream/90 text-xs mt-8 max-w-lg mx-auto">
          These statements have not been evaluated by any regulatory body. This product is not
          intended to diagnose, treat, cure, or prevent any disease. Individual results may vary.
        </p>
      </div>
    </footer>
  )
}
