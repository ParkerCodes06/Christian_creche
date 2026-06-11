import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand-col">
          <div className="footer-brand">
            <svg width="40" height="40" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <rect x="36" y="8" width="28" height="84" rx="6" fill="var(--yellow)"/>
              <rect x="8" y="36" width="84" height="28" rx="6" fill="var(--yellow)"/>
            </svg>
            <span className="footer-brand-text">
              Christian Creche
              <small>Preschool & Daycare</small>
            </span>
          </div>
          <p className="footer-desc">
            Where little minds bloom in God's love. Providing quality Christian early childhood education
            in a warm, loving environment. <em>"Jesus said, 'Let the little children come to me...'"</em> — Matthew 19:14
          </p>
          <div className="footer-contact">
            <p>
              Shop 18, Meyer St, Roodepoort, 1725, South Africa
            </p>
            <p>
              <a href="tel:+27872118352">078 211 8352</a>
            </p>
            <p>
              <a href="mailto:info@christiancreche.co.za">info@christiancreche.co.za</a>
            </p>
          </div>
          <div className="footer-social">
            <a href="#" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2z"/></svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" aria-label="WhatsApp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/classes">Our Programs</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Working Hours</h4>
          <ul className="footer-hours-list">
            <li><span>Monday – Friday</span><span>07:00 – 17:30</span></li>
            <li><span>Saturday</span><span>Closed</span></li>
            <li><span>Sunday</span><span>Closed</span></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Christian Creche. All rights reserved.</p>
          <p className="footer-bottom-tagline">Sharing God's love with the next generation</p>
          <p className="footer-credit">Done by <a href="mailto:senyokod@gmail.com">ParkerDoesIT</a></p>
        </div>
      </div>
    </footer>
  )
}
