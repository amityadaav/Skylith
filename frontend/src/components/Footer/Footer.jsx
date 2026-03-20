import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const shopLinks    = ["Men's Clothing", "Women's Fashion", "Footwear", "Accessories", "Kids Wear", "New Arrivals"]
const helpLinks    = ['Track Order', 'Returns & Refunds', 'Size Guide', 'FAQs', 'Contact Us']
const companyLinks = ['About Aurvexe', 'Careers', 'Press', 'Sustainability', 'Privacy Policy']

const socials = [
  { label: 'X',         icon: '𝕏',  href: '#' },
  { label: 'LinkedIn',  icon: 'in', href: '#' },
  { label: 'Instagram', icon: '▣',  href: '#' },
  { label: 'YouTube',   icon: '▶',  href: '#' },
]

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__top">

        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            Aurv<span>exe</span>
          </Link>
          <p className="footer__tagline">
            Fashion that speaks to the discerning soul. Curated style, premium
            quality, delivered with purpose.
          </p>
          <div className="footer__socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} className="footer__social" aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
          <div className="footer__trust">
            <div className="footer__trust-badge">🔒 SSL Secure</div>
            <div className="footer__trust-badge">↩ 30-Day Returns</div>
            <div className="footer__trust-badge">🚀 Fast Shipping</div>
          </div>
        </div>

        {/* Links */}
        <div className="footer__col">
          <div className="footer__col-title">Shop</div>
          <ul className="footer__links">
            {shopLinks.map((l) => (
              <li key={l}><Link to="#">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <div className="footer__col-title">Help</div>
          <ul className="footer__links">
            {helpLinks.map((l) => (
              <li key={l}><Link to="#">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <div className="footer__col-title">Company</div>
          <ul className="footer__links">
            {companyLinks.map((l) => (
              <li key={l}><Link to="#">{l}</Link></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Aurvexe. All rights reserved.</span>
        <div className="footer__payments">
          {['Visa', 'MC', 'UPI', 'GPay', 'PayTM'].map((p) => (
            <span key={p} className="footer__payment-badge">{p}</span>
          ))}
        </div>
        <span>
          Made with ♥ in <span className="footer__india">India</span>
        </span>
      </div>
    </footer>
  )
}

export default Footer