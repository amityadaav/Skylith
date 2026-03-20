import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './PromoBanner.css'

const useCountdown = (targetDate) => {
  const calc = () => {
    const diff = Math.max(0, targetDate - Date.now())
    return {
      days:  Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      mins:  Math.floor((diff % 3600000) / 60000),
      secs:  Math.floor((diff % 60000) / 1000),
    }
  }
  const [time, setTime] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000)
    return () => clearInterval(id)
  }, [targetDate])
  return time
}

const pad = (n) => String(n).padStart(2, '0')

const PromoBanner = () => {
  const target = useRef(Date.now() + 3 * 86400000 + 14 * 3600000 + 27 * 60000 + 44000)
  const { days, hours, mins, secs } = useCountdown(target.current)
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

  const units = [
    { label: 'Days',  value: pad(days)  },
    { label: 'Hours', value: pad(hours) },
    { label: 'Mins',  value: pad(mins)  },
    { label: 'Secs',  value: pad(secs)  },
  ]

  return (
    <div className="promo reveal" ref={sectionRef}>
      <div className="promo__glow" />
      <div className="promo__corner promo__corner--tl" />
      <div className="promo__corner promo__corner--br" />

      <div className="promo__left">
        <div className="promo__eyebrow">
          <span className="promo__eyebrow-line" />
          Limited Time Offer
        </div>
        <h2 className="promo__title">
          Season End<br />
          <span>Sale — Up To 60%</span>
        </h2>
        <p className="promo__desc">
          Don't miss our biggest sale of the year. Hundreds of styles across every
          category, discounted for a limited time only.
        </p>
        <Link to="/sale" className="btn-primary promo__cta">
          Shop the Sale
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      <div className="promo__right">
        <div className="promo__countdown">
          {units.map((u, i) => (
            <React.Fragment key={u.label}>
              <div className="promo__count-block">
                <span className="promo__count-num">{u.value}</span>
                <span className="promo__count-label">{u.label}</span>
              </div>
              {i < units.length - 1 && (
                <span className="promo__count-sep">:</span>
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="promo__sub-note">Offer ends soon — don't wait</div>
      </div>
    </div>
  )
}

export default PromoBanner