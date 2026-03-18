import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function TransformationTimeline() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.timeline-step', {
        scrollTrigger: {
          trigger: '.timeline-container',
          start: 'top 75%',
        },
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 0.7,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const milestones = [
    {
      time: 'Day 1',
      title: 'First Cycle',
      emotional: 'Surprised — the air actually smells different. Not "masked." Genuinely neutral.',
      tangible: 'Have your cigarette, press the button, go make a cup of tea. Come back in 30 minutes to air that smells like... nothing.',
    },
    {
      time: 'Week 1',
      title: 'Years of Buildup Start Breaking Down',
      emotional: 'A quiet relief. You start to notice the difference when you walk in from outside.',
      tangible: 'The stale, embedded smell in your curtains and furniture starts fading. Daily cycles are compounding.',
    },
    {
      time: 'Week 2',
      title: 'You Start Having People Over Again',
      emotional: 'The dread before visitors arrives starts to fade. You feel comfortable in your own home again.',
      tangible: 'Your neighbour pops round for a cuppa. No wrinkling nose. No awkward silence. Just a normal visit.',
    },
    {
      time: 'Month 1',
      title: 'It\'s Just Part of the Routine',
      emotional: 'Smoking at home doesn\'t come with guilt anymore. It\'s your home, your choice — without consequences.',
      tangible: 'OdorGo is part of your day. Smoke. Press the button. Done. Simple as making a cup of tea.',
    },
    {
      time: 'Month 3+',
      title: 'The Grandkids Are Back',
      emotional: 'Your daughter suggests Sunday lunch at yours. The grandkids run in without a word about smell. That\'s the moment.',
      tangible: 'Your home smells like any non-smoker\'s home. Decades of embedded smoke — neutralised.',
    },
  ]

  return (
    <section ref={sectionRef} className="py-28 md:py-36 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-clay font-heading text-base tracking-wider uppercase mb-4">Your journey</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-4">
            What Happens After<br />
            <span className="gradient-text">You Press the Button</span>
          </h2>
          <p className="text-cream/90 text-lg max-w-xl mx-auto">
            No complicated setup. No learning curve. Just a simple routine that brings your family back.
          </p>
        </div>

        <div className="timeline-container relative">
          {/* Vertical line */}
          <div className="absolute left-[23px] md:left-[27px] top-0 bottom-0 w-px bg-gradient-to-b from-clay/30 via-clay/10 to-transparent" />

          <div className="space-y-8">
            {milestones.map((m, i) => (
              <div key={i} className="timeline-step relative flex gap-6">
                <div className="flex-shrink-0 relative">
                  <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center border-2 ${
                    i === milestones.length - 1
                      ? 'border-clay bg-clay/20'
                      : 'border-white/10 bg-white/[0.03]'
                  }`}>
                    <span className={`font-mono text-xs font-bold ${
                      i === milestones.length - 1 ? 'text-clay' : 'text-cream/80'
                    }`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                <div className="pb-2">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-clay text-sm font-medium">{m.time}</span>
                    <span className="text-cream/80">—</span>
                    <span className="font-heading font-semibold text-cream">{m.title}</span>
                  </div>
                  <p className="text-cream/80 text-base leading-relaxed mb-1">
                    <span className="text-cream/80 font-medium">Feel:</span> {m.emotional}
                  </p>
                  <p className="text-cream/80 text-base leading-relaxed">
                    <span className="text-cream/80 font-medium">See:</span> {m.tangible}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
