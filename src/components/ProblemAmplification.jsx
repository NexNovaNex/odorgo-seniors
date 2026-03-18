import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckSquare, AlertTriangle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function ProblemAmplification() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.problem-item', {
        scrollTrigger: {
          trigger: '.problem-list',
          start: 'top 80%',
        },
        x: -30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power3.out',
      })

      gsap.from('.cost-card', {
        scrollTrigger: {
          trigger: '.cost-grid',
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const failedAttempts = [
    'Sprayed air freshener until the house smelled like a department store',
    'Left windows open — even in the dead of winter',
    'Burned through scented candles by the dozen',
    'Tried baking soda, vinegar bowls, coffee grounds',
    'Bought plug-in air fresheners for every room',
    'Washed curtains and sofa covers over and over',
    'Tried an expensive HEPA air purifier',
    'Even tried smoking only in one room (it didn\'t stay there)',
  ]

  const invisibleCosts = [
    { label: 'Your grandchildren', desc: '"Grandpa\'s house smells funny" — and now visits are getting shorter and further apart' },
    { label: 'Your pride', desc: 'You\'ve caught the look on your children\'s faces. The silent judgement. The "suggestion" to meet elsewhere.' },
    { label: 'Your social life', desc: 'You stopped inviting friends and neighbours round years ago. Too embarrassed.' },
    { label: 'Your comfort', desc: 'Standing outside in the rain and cold at your age — just to have a cigarette in peace.' },
  ]

  return (
    <section ref={sectionRef} className="py-28 md:py-36 relative">
      <div className="max-w-5xl mx-auto px-8">
        <div className="text-center mb-16">
          <p className="text-clay font-heading text-base tracking-wider uppercase mb-4">Sound familiar?</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight">
            You've Tried <span className="gradient-text">Everything</span>
          </h2>
          <p className="mt-4 text-cream/90 text-lg max-w-2xl mx-auto">
            And nothing sticks. The smell always comes back — because you were never actually removing it.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="problem-list space-y-3">
            {failedAttempts.map((attempt, i) => (
              <div key={i} className="problem-item flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5">
                <CheckSquare className="w-5 h-5 text-cream/80 flex-shrink-0 mt-0.5" />
                <span className="text-cream/80">{attempt}</span>
              </div>
            ))}
            <p className="text-cream/90 text-sm italic pt-2 pl-2">
              ...and the smell is still there when your family walks through the door.
            </p>
          </div>

          <div className="cost-grid space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <h3 className="font-heading text-xl font-semibold text-cream">What it's really costing you</h3>
            </div>

            {invisibleCosts.map((cost, i) => (
              <div key={i} className="cost-card p-5 rounded-xl bg-gradient-to-r from-white/[0.03] to-transparent border border-white/5">
                <p className="font-heading font-semibold text-cream mb-1">{cost.label}</p>
                <p className="text-cream/90 text-sm">{cost.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
