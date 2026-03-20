// import React, { useEffect, useRef } from 'react'
// import { Link } from 'react-router-dom'
// import { categories } from '../../data/data'
// import './Category.css'

// const CategoryCard = ({ cat, featured }) => {
//   return (
//     <div className={`cat-card ${featured ? 'cat-card--featured' : ''}`}>
//       <Link to={`/category/${cat.slug}`} className="cat-card__inner">
//         <div className={`cat-card__bg ${cat.bgClass}`} />
//         <div className="cat-card__icon">{cat.icon}</div>
//         <div className="cat-card__content">
//           <div className="cat-card__tag">{cat.tag}</div>
//           <div className="cat-card__name">{cat.name}</div>
//           <div className="cat-card__count">{cat.count}</div>
//         </div>
//         <div className="cat-card__arrow">
//           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
//             <path d="M5 12h14M12 5l7 7-7 7" />
//           </svg>
//         </div>
//         <div className="cat-card__overlay" />
//       </Link>
//     </div>
//   )
// }

// const Category = () => {
//   const sectionRef = useRef(null)

//   useEffect(() => {
//     const el = sectionRef.current
//     if (!el) return
//     const observer = new IntersectionObserver(
//       ([entry]) => { if (entry.isIntersecting) el.classList.add('visible') },
//       { threshold: 0.1 }
//     )
//     observer.observe(el)
//     return () => observer.disconnect()
//   }, [])

//   return (
//     <section className="category section reveal" ref={sectionRef}>
//       <div className="category__header">
//         <div className="section-label">Browse By</div>
//         <div className="section-title">
//           Shop <em>every</em><br />category
//         </div>
//       </div>
//       <div className="category__grid">
//         {categories.map((cat, i) => (
//           <CategoryCard key={cat.id} cat={cat} featured={i === 0} />
//         ))}
//       </div>
//     </section>
//   )
// }

// export default Category

import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../../data/data'
import './Category.css'

const CategoryCard = ({ cat, featured }) => {
  const IconComponent = cat.icon

  return (
    <div className={`cat-card ${featured ? 'cat-card--featured' : ''}`}>
      <Link to={`/category/${cat.slug}`} className="cat-card__inner">
        <div className={`cat-card__bg ${cat.bgClass}`} />

        <div className="cat-card__icon">
          <IconComponent size={featured ? 56 : 44} strokeWidth={1.0} />
        </div>

        <div className="cat-card__content">
          <div className="cat-card__tag">{cat.tag}</div>
          <div className="cat-card__name">{cat.name}</div>
          <div className="cat-card__count">{cat.count}</div>
        </div>

        <div className="cat-card__arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>

        <div className="cat-card__overlay" />
      </Link>
    </div>
  )
}

const Category = () => {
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

  return (
    <section className="category section reveal" ref={sectionRef}>
      <div className="category__header">
        <div className="section-label">Browse By</div>
        <div className="section-title">
          Shop <em>every</em><br />category
        </div>
      </div>
      <div className="category__grid">
        {categories.map((cat, i) => (
          <CategoryCard key={cat.id} cat={cat} featured={i === 0} />
        ))}
      </div>
    </section>
  )
}

export default Category