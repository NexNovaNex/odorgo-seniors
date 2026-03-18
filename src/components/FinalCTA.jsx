import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ShieldCheck, Truck, ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function FinalCTA() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-content', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-28 md:py-36 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-clay/[0.03] to-charcoal" />

      <div className="relative max-w-3xl mx-auto px-6">
        <div className="cta-content text-center">
          <img
            src="/images/hf_20260318_055642_7e65e339-d2a6-4fa3-8430-e1f3370259c1.jpeg"
            alt="Person relaxing at home with OdorGo on the side table"
            className="w-64 h-64 rounded-full object-cover mx-auto mb-10 shadow-lg border-4 border-clay/20"
          />
          <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-6">
            Your Family Shouldn't Have to Choose Between
            <span className="gradient-text"> Loving You and Breathing</span>
          </h2>

          <p className="text-lg text-cream/80 leading-relaxed max-w-2xl mx-auto mb-10">
            You've earned the right to relax in your own home. You shouldn't have to freeze outside or feel
            guilty every time your grandkids visit. OdorGo doesn't ask you to change — it just removes the
            one thing that's been coming between you and your family.{' '}
            <span className="text-cream/90 font-medium">The smell. Gone. For good.</span>
          </p>

          <a
            href="#pricing"
            className="inline-flex items-center gap-3 px-10 py-5 bg-clay text-charcoal font-heading font-bold text-lg rounded-xl hover:bg-clay-light transition-all animate-pulse-glow"
          >
            Freshen My Home Now
            <ArrowRight className="w-5 h-5" />
          </a>

          <div className="flex flex-wrap justify-center gap-6 mt-8 text-cream/80 text-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-clay/50" />
              <span>60-Day Money-Back Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-clay/50" />
              <span>Free Shipping on All Orders</span>
            </div>
          </div>

          <p className="mt-8 text-cream/90 text-sm max-w-lg mx-auto">
            If it doesn't work for you, send it back. Full refund within 60 days. No questions, no hassle.
            We're that confident because the science doesn't lie.
          </p>
        </div>
      </div>
    </section>
  )
}
