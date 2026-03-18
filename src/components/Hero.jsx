import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Shield, Star, Wind } from 'lucide-react'

export default function Hero() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.6 })
        .from('.hero-headline', { y: 40, opacity: 0, duration: 0.8 }, '-=0.3')
        .from('.hero-sub', { y: 30, opacity: 0, duration: 0.7 }, '-=0.4')
        .from('.hero-cta', { y: 20, opacity: 0, duration: 0.6 }, '-=0.3')
        .from('.hero-trust', { y: 20, opacity: 0, duration: 0.6 }, '-=0.3')
        .from('.hero-image', { scale: 0.95, opacity: 0, duration: 1 }, '-=0.8')
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-clay/5 via-charcoal to-charcoal" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-clay/5 blur-[120px]" />

      <div className="relative max-w-5xl mx-auto px-8 text-center">
        <div className="hero-badge inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-clay/10 border border-clay/20 mb-10">
          <Wind className="w-5 h-5 text-clay" />
          <span className="text-base font-heading text-clay">Trusted by 10,000+ Homeowners</span>
        </div>

        <h1 className="hero-headline font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] mb-8">
          Your Grandkids Shouldn't Have to
          <span className="gradient-text"> Hold Their Breath</span><br />
          When They Visit
        </h1>

        <p className="hero-sub text-xl md:text-2xl text-cream/90 leading-relaxed max-w-3xl mx-auto mb-10">
          You've smoked for decades. It's your home. Your choice. But the smell is pushing your family away — and
          deep down, <span className="text-cream font-medium">you know it.</span> There's a way to keep smoking
          in your own home without the smell driving everyone out.
        </p>

        <div className="hero-cta flex flex-col sm:flex-row gap-5 justify-center mb-12">
          <a
            href="#pricing"
            className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-clay text-white font-heading font-bold text-xl rounded-2xl hover:bg-clay-light transition-all animate-pulse-glow"
          >
            Freshen My Home Now
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center gap-2 px-10 py-5 border-2 border-cream/15 text-cream/80 font-heading font-medium text-xl rounded-2xl hover:border-clay/40 hover:text-clay transition-all"
          >
            See How It Works
          </a>
        </div>

        <div className="hero-trust flex flex-wrap items-center justify-center gap-8 text-base text-cream/90">
          <div className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-clay text-clay" />
            ))}
            <span className="ml-2">4.9 out of 5</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-clay/60" />
            <span>60-Day Money-Back Guarantee</span>
          </div>
        </div>

        <div className="hero-image mt-14 relative max-w-3xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="/images/hf_20260318_055314_d3a55789-133d-42c2-8acb-a660ab59314c.png"
              alt="OdorGo portable ozone device on a coffee table in a cozy living room"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 bg-charcoal/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-clay/20 flex items-center justify-center flex-shrink-0">
                <Wind className="w-7 h-7 text-clay" />
              </div>
              <div className="text-left">
                <p className="text-cream font-heading font-semibold text-lg">ActiveOzone™ Technology</p>
                <p className="text-cream/80 text-base">One button. 30 minutes. Smoke smell gone.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
