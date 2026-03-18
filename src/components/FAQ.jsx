import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="border border-white/5 rounded-xl overflow-hidden">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
      >
        <span className="font-heading font-semibold text-cream pr-4">{question}</span>
        <ChevronDown className={`w-5 h-5 text-clay flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-5 pb-5 text-cream/80 text-base leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.faq-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const faqs = [
    {
      q: 'Is this safe to use in my home?',
      a: 'Absolutely. You simply press the button, step out of the room for 30 minutes (go make a cup of tea, watch the telly in another room), and come back to clean air. The ozone does its work while you\'re away, then naturally reverts back to regular oxygen. OdorGo\'s built-in auto-shutoff timer ensures safe, controlled use every time. It\'s the same technology hospitals and hotels have used for decades.',
    },
    {
      q: 'I\'ve smoked inside for 30+ years. Will it really work on that level of buildup?',
      a: 'Yes. Ozone oxidation is the same method used by professional smoke damage restoration companies — the ones insurance companies hire after house fires. It doesn\'t mask the odor. It breaks the molecular bonds of smoke particles embedded in your curtains, carpets, furniture, and walls — and converts them into harmless CO₂ and water vapor. Daily use compounds the effect. Most people with decades of buildup see dramatic improvement within 2-3 weeks.',
    },
    {
      q: 'Is it complicated to use? I\'m not good with technology.',
      a: 'It\'s genuinely one button. Press it, walk away, come back in 30 minutes. No apps to download. No settings to configure. No filters to change. No refills to buy. If you can press a light switch, you can use OdorGo. Many of our happiest customers are people who specifically told us they hate gadgets.',
    },
    {
      q: 'What about my cat/dog?',
      a: 'Just make sure your pet is in another room during the 30-minute cycle — same as you. Once the ozone has reverted to oxygen (about an hour after the cycle ends), everything is completely safe for pets. Most people run it while they\'re having lunch in the kitchen, or while they pop out to the shops.',
    },
    {
      q: 'How is this different from the air purifiers I\'ve tried?',
      a: 'HEPA air purifiers trap particles that float through the filter. But smoke odor molecules are far smaller — they bond to your walls, fabrics, and furniture at a molecular level. No filter can reach them. OdorGo\'s ozone actively seeks out and destroys these molecules wherever they hide — in your curtains, your sofa, your carpet. It\'s the difference between wiping dust off a shelf and deep-cleaning the whole room.',
    },
    {
      q: 'How often do I need to use it?',
      a: 'Most people run one cycle after their last cigarette of the day. It becomes part of the evening routine — have your last smoke, press the button, head to bed. That\'s it. If you have visitors coming, you can run an extra cycle beforehand for good measure.',
    },
    {
      q: 'What if it doesn\'t work for me?',
      a: 'You\'re covered by our 60-day money-back guarantee. Use it for two full months. If you\'re not satisfied — for any reason at all — send it back for a complete refund. No questions asked. No forms to fill in. We take on all the risk because we know it works.',
    },
    {
      q: 'Does it help with other smells too?',
      a: 'Yes — ozone destroys all organic odor molecules. Cooking smells, pet odor, musty rooms, damp. If it has a smell, OdorGo can eliminate it. Many customers bought it for smoke and ended up using it for the kitchen and the spare bedroom too.',
    },
  ]

  return (
    <section ref={sectionRef} className="py-28 md:py-36 relative" id="faq">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-moss to-charcoal" />

      <div className="relative max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-clay font-heading text-base tracking-wider uppercase mb-4">Common questions</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight">
            Straight <span className="gradient-text">Answers</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <FAQItem
                question={faq.q}
                answer={faq.a}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
