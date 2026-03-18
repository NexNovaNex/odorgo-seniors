import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Atom, FlaskConical, Building2, Award } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function UniqueMechanism() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.mech-card', {
        scrollTrigger: {
          trigger: '.mech-grid',
          start: 'top 75%',
        },
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: 'power3.out',
      })

      gsap.from('.mech-hero', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const proofPoints = [
    {
      icon: Atom,
      title: 'Molecular Destruction',
      desc: 'Ozone (O₃) breaks the chemical bonds of smoke particles, converting them into harmless CO₂ and water vapor. Not masking — destroying.',
    },
    {
      icon: FlaskConical,
      title: 'Over 100 Years of Science',
      desc: 'Ozone oxidation has been studied for over a century. Peer-reviewed research confirms its effectiveness against the volatile organic compounds found in cigarette smoke.',
    },
    {
      icon: Building2,
      title: 'Used by Hospitals & Hotels',
      desc: 'Hotels, hospitals, and fire restoration companies have used industrial ozone generators for decades. OdorGo puts that same technology in a device you can hold in one hand.',
    },
    {
      icon: Award,
      title: 'Nature\'s Own Cleaner',
      desc: 'Ozone is created naturally by lightning and sunlight. It\'s how the atmosphere cleans itself. OdorGo simply replicates that same process — right in your living room.',
    },
  ]

  return (
    <section ref={sectionRef} className="py-28 md:py-36 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mech-hero text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-clay/10 border border-clay/20 mb-6">
            <Atom className="w-4 h-4 text-clay" />
            <span className="font-heading text-base text-clay">ActiveOzone™ Technology</span>
          </div>

          <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-6">
            Don't Mask the Smoke.<br />
            <span className="gradient-text">Destroy It Completely.</span>
          </h2>

          <p className="text-lg text-cream/80 max-w-2xl mx-auto leading-relaxed">
            OdorGo generates activated ozone (O₃) — nature's most powerful oxidizer — that seeks out
            and breaks apart smoke particles wherever they hide. In your curtains. In your sofa. In your carpets.
            In 30 minutes, they're gone. Not hidden. <span className="text-cream/90 font-medium">Gone.</span>
          </p>
        </div>

        {/* Visual comparison */}
        <div className="mech-hero grid md:grid-cols-2 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/10">
            <p className="font-heading font-bold text-red-400 mb-3 text-lg">Air Fresheners & Sprays</p>
            <div className="space-y-2 text-cream/90 text-base">
              <p>→ Spray fragrance molecules into the air</p>
              <p>→ Temporarily trick your nose</p>
              <p>→ Smoke molecules remain in your fabrics</p>
              <p>→ Smell returns in 20–60 minutes</p>
              <p>→ Repeat forever. Keep buying refills.</p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-clay/5 border border-clay/10">
            <p className="font-heading font-bold text-clay mb-3 text-lg">OdorGo ActiveOzone™</p>
            <div className="space-y-2 text-cream/80 text-base">
              <p>→ Generates ozone (O₃) that fills the room</p>
              <p>→ O₃ bonds with smoke molecules on contact</p>
              <p>→ Breaks their molecular structure apart</p>
              <p>→ Converts them to CO₂ + H₂O (harmless)</p>
              <p>→ Room smells neutral. Done.</p>
            </div>
          </div>
        </div>

        <div className="mech-grid grid sm:grid-cols-2 gap-6">
          {proofPoints.map((point, i) => {
            const Icon = point.icon
            return (
              <div key={i} className="mech-card group p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-clay/20 transition-all">
                <div className="w-12 h-12 rounded-xl bg-clay/10 flex items-center justify-center mb-4 group-hover:bg-clay/20 transition-colors">
                  <Icon className="w-6 h-6 text-clay" />
                </div>
                <h3 className="font-heading font-semibold text-cream text-lg mb-2">{point.title}</h3>
                <p className="text-cream/90 text-base leading-relaxed">{point.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
