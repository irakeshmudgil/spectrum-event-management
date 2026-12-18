import { ArrowUpRight } from 'lucide-react'

export default function FinalCTA({ openModal }) {
  return (
    <section className="final-cta">
      <div className="final-overlay" />
      <div className="final-content">
        <p className="eyebrow">The stage is waiting</p>
        <h2>Let's Create Something Extraordinary</h2>
        <p>Whether you're looking to book exceptional talent or showcase your own, Spectrum brings opportunities and unforgettable experiences together.</p>
        <div className="final-actions">
          <button className="button button--gold" type="button" onClick={() => openModal('Artist booking')}>Book an Artist <ArrowUpRight size={17} /></button>
          <button className="button button--outline" type="button" onClick={() => openModal('Artist registration')}>Join as an Artist <ArrowUpRight size={17} /></button>
        </div>
      </div>
    </section>
  )
}
