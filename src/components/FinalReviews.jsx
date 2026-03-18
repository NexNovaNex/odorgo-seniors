import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function FinalReviews() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.review-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const reviews = [
    {
      quote: "I thought my house smelled fine. Then my daughter visited after I'd been using OdorGo for a week and said 'Dad, what did you do? It smells so much better in here.' I genuinely had no idea how bad it was.",
      name: 'Arthur G.',
      tag: '74, Retired, smoker for 50 years',
      stars: 5,
    },
    {
      quote: "My mobility isn't what it used to be. Going outside to smoke in winter was becoming dangerous — I slipped on the steps twice. Now I smoke indoors again and OdorGo handles the rest. Simple.",
      name: 'Jean B.',
      tag: '69, Lives alone',
      stars: 5,
    },
    {
      quote: "My wife passed three years ago. She used to handle the house smells. I didn't realise how much it had built up until my son stopped bringing the grandkids over. Got an OdorGo. They're back every weekend now.",
      name: 'Harold K.',
      tag: '73, Widower, grandfather of 4',
      stars: 5,
    },
    {
      quote: "I bought it for my mum. She's 78 and would never buy something like this herself. After a month, she rang me to say the neighbour complimented how fresh her house smelled. First time in 40 years.",
      name: 'Sarah T.',
      tag: "Bought for her 78-year-old mother",
      stars: 5,
    },
    {
      quote: "No filters to change. No apps. No nonsense. Press a button. That's it. At my age, that's exactly what I want. And it actually works — my home hasn't smelled this clean since the 80s.",
      name: 'Bob R.',
      tag: '66, Retired mechanic',
      stars: 5,
    },
    {
      quote: "I was embarrassed to have the home care nurse visit. She must have noticed the smoke smell every time. After two weeks with OdorGo, she actually commented that something seemed different. I just smiled.",
      name: 'Dorothy M.',
      tag: '71, Semi-retired',
      stars: 5,
    },
  ]

  return (
    <section ref={sectionRef} className="py-28 md:py-36 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-clay font-heading text-base tracking-wider uppercase mb-4">More stories</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight">
            Thousands of Homes.<br />
            <span className="gradient-text">Families Back Together.</span>
          </h2>
        </div>

        {/* Featured testimonial with image */}
        <div className="review-card mb-8 p-8 md:p-10 rounded-2xl bg-gradient-to-br from-clay/5 to-transparent border border-clay/10">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <img
              src="/images/hf_20260228_074958_9334e024-a82d-4929-b607-0b61009f49c9.png"
              alt="Happy OdorGo customer"
              className="w-48 h-48 rounded-2xl object-cover flex-shrink-0"
            />
            <div>
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-clay text-clay" />
                ))}
              </div>
              <p className="text-lg md:text-xl text-cream/80 leading-relaxed mb-4">
                "45 years of smoking in this house. Every visitor could tell. My daughter used to open all the windows
                the moment she walked in. She doesn't do that anymore. Last Sunday she brought the kids over and they
                stayed all afternoon. Nobody mentioned the smell. Not once. That little device changed everything."
              </p>
              <p className="font-heading font-semibold text-cream text-lg">George P.</p>
              <p className="text-cream/80 text-base">76, Homeowner, grandfather of 5</p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <div key={i} className="review-card p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-clay/10 transition-all">
              <div className="flex gap-1 mb-3">
                {[...Array(r.stars)].map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-clay text-clay" />
                ))}
              </div>
              <p className="text-cream/90 text-base leading-relaxed mb-4">"{r.quote}"</p>
              <div>
                <p className="font-heading font-semibold text-cream text-sm">{r.name}</p>
                <p className="text-cream/80 text-xs">{r.tag}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Soft re-CTA */}
        <div className="text-center mt-14">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 text-clay hover:text-clay-light transition-colors font-heading font-semibold"
          >
            Ready to freshen your home?
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
