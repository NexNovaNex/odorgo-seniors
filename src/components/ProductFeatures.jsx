import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Fingerprint, Timer, Maximize2, BatteryCharging, VolumeX, ShieldCheck } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function ProductFeatures() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: '.features-grid',
          start: 'top 75%',
        },
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
      })

      gsap.from('.product-visual', {
        scrollTrigger: {
          trigger: '.product-visual',
          start: 'top 80%',
        },
        scale: 0.9,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const features = [
    {
      icon: Fingerprint,
      title: 'One Button. That\'s It.',
      benefit: 'No apps. No settings. No fiddling. Press one button and walk away. Couldn\'t be simpler.',
    },
    {
      icon: Timer,
      title: '30-Minute Deep Clean',
      benefit: 'Have your cigarette. Press the button. Go make a cup of tea. Come back to fresh air.',
    },
    {
      icon: Maximize2,
      title: 'Covers Your Whole Home',
      benefit: 'One device handles rooms up to 500 sq ft. Living room, bedroom, kitchen — wherever you smoke.',
    },
    {
      icon: BatteryCharging,
      title: 'Rechargeable — No Filters',
      benefit: 'Charges with a simple USB cable. No filters to replace. No refills to buy. Ever.',
    },
    {
      icon: VolumeX,
      title: 'Whisper Quiet',
      benefit: 'You won\'t even know it\'s running. Use it while you watch TV, read, or have a nap.',
    },
    {
      icon: ShieldCheck,
      title: 'Auto-Shutoff Safety',
      benefit: 'Built-in timer shuts off automatically when the cycle is done. No need to remember anything.',
    },
  ]

  return (
    <section ref={sectionRef} className="py-28 md:py-36 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-moss to-charcoal" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-clay font-heading text-base tracking-wider uppercase mb-4">Meet OdorGo</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-4">
            Simple Enough for Anyone.<br />
            <span className="gradient-text">Powerful Enough for Decades of Smoke.</span>
          </h2>
          <p className="text-cream/90 text-lg max-w-xl mx-auto">
            Small enough for your side table. No complicated setup. No maintenance. Just press and go.
          </p>
        </div>

        {/* Product image */}
        <div className="product-visual relative mb-16 max-w-2xl mx-auto">
          <div className="rounded-2xl overflow-hidden">
            <img
              src="/images/hf_20260318_055404_f5167320-635a-4ab4-9a24-65a476db74b1.jpeg"
              alt="OdorGo portable ozone device close-up showing USB-C port and blue LED"
              className="w-full h-[350px] object-contain rounded-2xl bg-charcoal"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/20 rounded-2xl" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
            <p className="font-heading font-bold text-2xl text-cream mb-1">OdorGo Pro</p>
            <p className="text-clay text-sm font-mono">ActiveOzone™ Portable Purifier</p>
          </div>
        </div>

        <div className="features-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat, i) => {
            const Icon = feat.icon
            return (
              <div key={i} className="feature-card group p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-clay/20 transition-all">
                <div className="w-10 h-10 rounded-lg bg-clay/10 flex items-center justify-center mb-4 group-hover:bg-clay/20 transition-colors">
                  <Icon className="w-5 h-5 text-clay" />
                </div>
                <h3 className="font-heading font-semibold text-cream mb-2">{feat.title}</h3>
                <p className="text-cream/90 text-base leading-relaxed">{feat.benefit}</p>
              </div>
            )
          })}
        </div>

        {/* Product infographic */}
        <div className="mt-16 max-w-3xl mx-auto">
          <img
            src="/images/Screenshot2024-05-31at4.51.46PM.webp"
            alt="OdorGo features overview — effective, rechargeable, no filters, multi-use, easy to use"
            className="w-full rounded-2xl"
          />
        </div>
      </div>
    </section>
  )
}
