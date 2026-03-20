import React, { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../../data/data'
import ProductCard from '../ProductCard/ProductCard'
import './FeaturedProducts.css'

const FILTERS = ['All', 'Men', 'Women', 'Footwear', 'Accessories']

const FeaturedProducts = () => {
  const [active, setActive] = useState('All')
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible') },
      { threshold: 0.08 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const filtered = active === 'All'
    ? products
    : products.filter(p =>
        p.category.toLowerCase().includes(active.toLowerCase()) ||
        p.brand.toLowerCase().includes(active.toLowerCase())
      )

  return (
    <section className="featured section reveal" ref={sectionRef}>

      <div className="featured__header">
        <div>
          <div className="section-label">Hand-Picked</div>
          <div className="section-title">
            Featured <em>Drops</em>
          </div>
        </div>
        <Link to="/shop" className="featured__view-all">
          View All Products
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* Filter tabs */}
      <div className="featured__filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`featured__filter-btn ${active === f ? 'featured__filter-btn--active' : ''}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Products grid */}
      <div className="featured__grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </section>
  )
}

export default FeaturedProducts