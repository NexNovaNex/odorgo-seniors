import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function BackgroundStory() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.story-block', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-28 md:py-36 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-moss to-charcoal" />

      <div className="relative max-w-3xl mx-auto px-8">
        <p className="story-block text-clay font-heading text-base tracking-wider uppercase mb-8">A familiar story</p>

        <div className="space-y-10 text-xl md:text-2xl leading-relaxed text-cream/90">
          <p className="story-block">
            <span className="text-cream font-medium">I've been smoking for over 40 years.</span> It's just part of who
            I am. A cigarette with my morning coffee. One after dinner while I watch the news. It's my home, my routine,
            my business.
          </p>

          <p className="story-block">
            But last Christmas, my granddaughter walked through the front door and wrinkled her little nose.
            She tugged on her mum's sleeve and whispered — loud enough for everyone to hear —{' '}
            <span className="text-cream font-medium">"Grandpa's house smells funny."</span>
          </p>

          <p className="story-block">
            My daughter gave me that look. The one she's been giving me for years. The one that says{' '}
            <em>"We've talked about this."</em> I laughed it off. But it sat with me. It's been sitting with me ever since.
          </p>

          <p className="story-block">
            The truth is, I'd started noticing things. My son-in-law suggesting we "meet at a restaurant instead."
            The grandkids asking to play outside even when it's freezing. Visits getting shorter. Excuses getting longer.
          </p>

          <p className="story-block text-cream/90 italic border-l-4 border-clay/30 pl-8 py-2">
            I tried everything. Left windows open all winter with the heating on full blast. Sprayed so much
            air freshener I could taste it. Bought one of those plug-in things for every room. Even tried
            bowls of vinegar like my neighbour suggested. Nothing. The smell was always there underneath,
            waiting for the perfume to wear off.
          </p>

          <p className="story-block">
            <span className="text-cream font-medium">Then I found out why none of it worked.</span> And it changed everything.
          </p>
        </div>
      </div>
    </section>
  )
}
