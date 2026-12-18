import { Camera, Share2, BriefcaseBusiness } from 'lucide-react'

export default function Footer({ openModal }) {
  return (
    <footer className="footer">
      <div className="footer-shell">
        <div className="footer-brand">
          <a className="brand" href="#home" aria-label="Spectrum home"><img className="brand-logo" src="/spectrum-logo.png" alt="Spectrum" /></a>
          <p>Bringing exceptional talent and extraordinary experiences together.</p>
        </div>
        <div className="footer-column">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <button type="button" onClick={() => openModal('Artist booking')}>Book an Artist</button>
          <button type="button" onClick={() => openModal('Artist registration')}>Join as an Artist</button>
        </div>
        <div className="footer-column">
          <h3>Artist Categories</h3>
          {['Singers', 'Comedians', 'DJs', 'Celebrities', 'Anchors & Hosts'].map((item) => <button type="button" key={item} onClick={() => openModal(item)}>{item}</button>)}
        </div>
        <div className="footer-column">
          <h3>Follow Spectrum</h3>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Camera size={18} /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><Share2 size={18} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><BriefcaseBusiness size={18} /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Spectrum. All rights reserved.</span><span>Premium talent. Exceptional events.</span></div>
    </footer>
  )
}
