import React, { useState, useRef, useEffect } from 'react'
import './Newsletter.css'
 
const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const sectionRef = useRef(null)
 
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible') },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
 
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 2500)
      return
    }
    setStatus('loading')
    setTimeout(() => {
      setStatus('success')
      setEmail('')
    }, 1400)
  }
 
  return (
    <section className="newsletter reveal" ref={sectionRef}>
      <div className="newsletter__glow" />
 
      <div className="newsletter__content">
        <div className="section-label">Stay Ahead</div>
 
        <h2 className="section-title">
          Join the <em>Aurvexe</em><br />Inner Circle
        </h2>
 
        <p className="newsletter__desc">
          Get early access to new drops, exclusive member discounts, and style
          inspiration delivered straight to your inbox.
        </p>
 
        {status === 'success' ? (
          <div className="newsletter__success">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            You're in! Welcome to the Aurvexe Inner Circle.
          </div>
        ) : (
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <div className={`newsletter__input-wrap ${status === 'error' ? 'newsletter__input-wrap--error' : ''}`}>
              <input
                type="email"
                className="newsletter__input"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'loading'}
              />
              <button
                type="submit"
                className={`newsletter__btn ${status === 'loading' ? 'newsletter__btn--loading' : ''}`}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <span className="newsletter__spinner" />
                ) : (
                  <>Subscribe →</>
                )}
              </button>
            </div>
            {status === 'error' && (
              <p className="newsletter__error-msg">Please enter a valid email address.</p>
            )}
          </form>
        )}
 
        <p className="newsletter__privacy">
          No spam, ever. Unsubscribe anytime. Read our{' '}
          <a href="/privacy">Privacy Policy</a>.
        </p>
      </div>
 
      <div className="newsletter__deco">
        <div className="newsletter__deco-ring newsletter__deco-ring--1" />
        <div className="newsletter__deco-ring newsletter__deco-ring--2" />
        <div className="newsletter__deco-ring newsletter__deco-ring--3" />
        <span className="newsletter__deco-text">Aurvexe</span>
      </div>
    </section>
  )
}
 
export default Newsletter