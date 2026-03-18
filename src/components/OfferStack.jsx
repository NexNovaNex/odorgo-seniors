import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check, Truck, ShieldCheck, Gift, Flame } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function OfferStack() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pricing-card', {
        scrollTrigger: {
          trigger: '.pricing-grid',
          start: 'top 75%',
        },
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const tiers = [
    {
      name: 'Try It Out',
      units: '1 OdorGo',
      originalPrice: '$79.99',
      price: '$59.99',
      perUnit: '$59.99/unit',
      savings: null,
      popular: false,
      features: [
        'ActiveOzone™ portable purifier',
        '30-min deep clean cycle',
        'USB-C charging cable',
        'Simple quick start guide',
        'Free shipping',
      ],
      bonuses: [],
    },
    {
      name: 'Most Popular',
      units: '2 OdorGo',
      originalPrice: '$159.98',
      price: '$99.99',
      perUnit: '$50/unit',
      savings: 'Save $60',
      popular: true,
      features: [
        'Everything in Try It Out ×2',
        'One for the lounge, one for the bedroom',
        'Free shipping',
      ],
      bonuses: ['Free carrying case'],
    },
    {
      name: 'Whole Home',
      units: '3 OdorGo',
      originalPrice: '$239.97',
      price: '$129.99',
      perUnit: '$43.33/unit',
      savings: 'Save $110',
      popular: false,
      features: [
        'Everything in Try It Out ×3',
        'Cover your entire home',
        'Free shipping',
      ],
      bonuses: ['Free carrying case', 'Priority support'],
    },
  ]

  return (
    <section ref={sectionRef} className="py-28 md:py-36 relative" id="pricing">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-moss to-charcoal" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-clay font-heading text-base tracking-wider uppercase mb-4">Choose your plan</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-4">
            Keep Your Home.<br />
            <span className="gradient-text">Keep Your Family Close.</span>
          </h2>
          <p className="text-cream/90 text-lg max-w-xl mx-auto">
            Every plan includes free shipping and a 60-day money-back guarantee. No risk. Just results.
          </p>
        </div>

        {/* Anchoring */}
        <div className="text-center mb-10">
          <p className="text-cream/80 text-sm">
            Professional smoke remediation services charge <span className="text-cream/90 font-medium line-through">$200–$500</span> per visit.
            OdorGo does it every day — for a one-time cost.
          </p>
        </div>

        <div className="pricing-grid grid md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className={`pricing-card relative rounded-2xl p-7 flex flex-col ${
                tier.popular
                  ? 'bg-gradient-to-b from-clay/10 to-clay/5 border-2 border-clay/30'
                  : 'bg-white/[0.02] border border-white/5'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1 bg-clay text-charcoal font-heading font-bold text-xs rounded-full">
                  <Flame className="w-3.5 h-3.5" />
                  BEST VALUE
                </div>
              )}

              <div className="mb-6">
                <p className="font-heading font-semibold text-cream text-lg">{tier.name}</p>
                <p className="text-cream/80 text-sm">{tier.units}</p>
              </div>

              <div className="mb-6">
                <p className="text-cream/80 text-sm line-through">{tier.originalPrice}</p>
                <div className="flex items-end gap-2">
                  <span className="font-heading font-bold text-4xl text-cream">{tier.price}</span>
                  {tier.savings && (
                    <span className="text-clay font-heading text-base mb-1">{tier.savings}</span>
                  )}
                </div>
                <p className="text-cream/90 text-xs mt-1">{tier.perUnit}</p>
              </div>

              <div className="space-y-3 mb-6 flex-1">
                {tier.features.map((feat, j) => (
                  <div key={j} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-clay flex-shrink-0 mt-0.5" />
                    <span className="text-cream/80 text-base">{feat}</span>
                  </div>
                ))}
                {tier.bonuses.map((bonus, j) => (
                  <div key={`b-${j}`} className="flex items-start gap-2">
                    <Gift className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="text-cream/80 text-sm font-medium">{bonus}</span>
                  </div>
                ))}
              </div>

              <a
                href="#"
                className={`block text-center py-4 rounded-xl font-heading font-bold text-lg transition-all ${
                  tier.popular
                    ? 'bg-clay text-white hover:bg-clay-light'
                    : 'bg-white/5 text-cream hover:bg-white/10'
                }`}
              >
                {tier.popular ? 'Get the Best Value' : `Get ${tier.units}`}
              </a>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-6 mt-10 text-cream/80 text-sm">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-clay/50" />
            <span>Free Shipping</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-clay/50" />
            <span>60-Day Money-Back Guarantee</span>
          </div>
        </div>
      </div>
    </section>
  )
}
