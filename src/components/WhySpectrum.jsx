import { Sparkles, CalendarCheck, SlidersHorizontal, Headphones, ShieldCheck, PartyPopper } from 'lucide-react'
import { motion as Motion } from 'motion/react'

const benefits = [
  { number: '01', title: 'Curated Talent', text: 'Discover carefully selected artists and performers who bring exceptional talent and professionalism to your event.', icon: Sparkles },
  { number: '02', title: 'Seamless Booking', text: 'Enjoy a smooth and hassle-free booking experience, from discovering artists to finalising your event requirements.', icon: CalendarCheck },
  { number: '03', title: 'Personalised Recommendations', text: 'Find the right performers based on your event type, audience, preferences and budget.', icon: SlidersHorizontal },
  { number: '04', title: 'Professional Assistance', text: 'Get dedicated assistance and guidance throughout your artist booking journey.', icon: Headphones },
  { number: '05', title: 'Trusted Coordination', text: 'Experience clear communication and organised coordination to make your event planning easier.', icon: ShieldCheck },
  { number: '06', title: 'Unforgettable Experiences', text: 'Bring your event vision to life with exceptional performers and entertainment.', icon: PartyPopper },
]

export default function WhySpectrum() {
  return (
    <section className="why-section" id="why-spectrum">
      <div className="section-shell why-shell">
        <div className="why-intro">
          <p className="eyebrow">The Spectrum standard</p>
          <h2>Why Book Through Spectrum?</h2>
          <p>More than just artist bookings. We bring the right talent, expertise and seamless coordination to make every event exceptional.</p>
        </div>
        <div className="benefits-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <Motion.article
                className="benefit"
                key={benefit.title}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="benefit-top"><span>{benefit.number}</span><Icon size={22} strokeWidth={1.5} /></div>
                <h3>{benefit.title}</h3><p>{benefit.text}</p>
              </Motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
