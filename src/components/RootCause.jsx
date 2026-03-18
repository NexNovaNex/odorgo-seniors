import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Ban, ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function RootCause() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.root-block', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-28 md:py-36 relative" id="how-it-works">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-moss to-charcoal" />

      <div className="relative max-w-4xl mx-auto px-6">
        <div className="root-block text-center mb-16">
          <p className="text-clay font-heading text-base tracking-wider uppercase mb-4">The real reason nothing works</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight">
            You're Not Removing the Smell.<br />
            <span className="gradient-text">You're Hiding It.</span>
          </h2>
        </div>

        <div className="root-block bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-10 mb-10">
          <p className="text-lg text-cream/90 leading-relaxed mb-6">
            Here's what air fresheners, candles, and sprays actually do: they release chemical compounds that
            <span className="text-cream font-medium"> temporarily overpower your scent receptors</span> or layer fragrance
            on top of the odor. The smoke? It's still there — bonded into your curtains, your furniture, your wallpaper,
            your carpets. After 40 years, it's in everything.
          </p>

          <p className="text-lg text-cream/90 leading-relaxed mb-6">
            And here's the thing nobody tells you: <span className="text-cream font-medium">you can't smell it anymore.</span>{' '}
            It's called "nose blindness" — your brain has filtered out the smell because you've lived with it so long.
            But your family smells it the moment they walk through the door. Your grandkids smell it. Your neighbours smell it.
            You're the only one who doesn't.
          </p>

          <div className="flex items-start gap-4 p-5 rounded-xl bg-amber-500/5 border border-amber-500/10">
            <Ban className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-heading font-semibold text-cream mb-1">The $12 billion air freshener industry</p>
              <p className="text-cream/90 text-base leading-relaxed">
                They profit from products that wear off. They <em>need</em> you to keep buying refills, replacement
                cartridges, and new scents every month. A product that actually eliminated odor permanently would
                destroy their business model.
              </p>
            </div>
          </div>
        </div>

        {/* Before/After visual */}
        <div className="root-block mb-10 max-w-2xl mx-auto">
          <img
            src="/images/hf_20260318_054815_02fbd91b-57f6-4ae7-9c63-4128854917fc.png"
            alt="Before and after: smoky living room vs clean living room after OdorGo"
            className="w-full rounded-2xl shadow-lg"
          />
          <p className="text-center text-cream/80 text-base mt-3">Same room. Left: before OdorGo. Right: after one cycle.</p>
        </div>

        <div className="root-block text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-clay/5 border border-clay/10">
            <p className="text-cream/80 text-lg">
              <span className="text-cream font-medium">It's not your fault</span> nothing worked.
              You were never given a real solution.
            </p>
            <ArrowRight className="w-5 h-5 text-clay flex-shrink-0" />
          </div>
        </div>
      </div>
    </section>
  )
}
