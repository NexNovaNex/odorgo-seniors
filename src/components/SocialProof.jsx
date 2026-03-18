import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, Quote } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function SocialProof() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonial-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const mainTestimonial = {
    quote: "I've smoked in this house for 30 years. My grandkids used to say 'Grandma, your house smells funny.' Last visit? Not a word. They just played and laughed and stayed for hours. That meant more to me than anything money could buy.",
    name: 'Linda M.',
    tag: '67, Grandmother, smoker for 35 years',
    stars: 5,
  }

  const shortTestimonials = [
    {
      quote: "My daughter kept telling me she could smell it on the grandchildren's clothes when they got home. I didn't believe her — I couldn't smell anything. Got an OdorGo, and she hasn't mentioned it since. That was 4 months ago.",
      name: 'Frank D.',
      tag: '72, Retired builder',
      stars: 5,
    },
    {
      quote: "I'm 68 and I refuse to stand outside in the cold just to have a cigarette. It's my house. OdorGo lets me do what I want without the guilt of making the whole place reek.",
      name: 'Margaret P.',
      tag: '68, Homeowner',
      stars: 5,
    },
    {
      quote: "My son used to 'suggest' we meet at restaurants instead of my place. Since I got the OdorGo, he's been coming round every Sunday again. I know why. He knows I know. Neither of us says anything.",
      name: 'Dennis W.',
      tag: '71, Widower, smoked for 45 years',
      stars: 5,
    },
  ]

  return (
    <section ref={sectionRef} className="py-28 md:py-36 relative" id="results">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-clay font-heading text-base tracking-wider uppercase mb-4">Real results</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight">
            People Like You.<br />
            <span className="gradient-text">Families Reunited.</span>
          </h2>
        </div>

        {/* Featured testimonial with image */}
        <div className="testimonial-card mb-8 p-8 md:p-10 rounded-2xl bg-gradient-to-br from-clay/5 to-transparent border border-clay/10 relative">
          <Quote className="absolute top-6 right-6 w-10 h-10 text-clay/10" />
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <img
              src="/images/hf_20260228_093614_f6fdc2ad-8821-4964-8830-d9cedc2a87eb.png"
              alt="Happy grandmother using OdorGo"
              className="w-48 h-48 rounded-2xl object-cover flex-shrink-0"
            />
            <div>
              <div className="flex gap-1 mb-4">
                {[...Array(mainTestimonial.stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-clay text-clay" />
                ))}
              </div>
              <p className="text-lg md:text-xl text-cream/80 leading-relaxed mb-6">
                "{mainTestimonial.quote}"
              </p>
              <div>
                <p className="font-heading font-semibold text-cream text-lg">{mainTestimonial.name}</p>
                <p className="text-cream/80 text-base">{mainTestimonial.tag}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {shortTestimonials.map((t, i) => (
            <div key={i} className="testimonial-card p-6 rounded-2xl bg-white/[0.02] border border-white/5">
              <div className="flex gap-1 mb-3">
                {[...Array(t.stars)].map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-clay text-clay" />
                ))}
              </div>
              <p className="text-cream/90 text-base leading-relaxed mb-4">"{t.quote}"</p>
              <div>
                <p className="font-heading font-semibold text-cream text-sm">{t.name}</p>
                <p className="text-cream/80 text-xs">{t.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
