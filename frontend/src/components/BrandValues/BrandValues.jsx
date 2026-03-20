// import React, { useRef, useEffect } from 'react'
// import { values } from '../../data/data'
// import './BrandValues.css'

// const BrandValues = () => {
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
//     <section className="values section reveal" ref={sectionRef}>
//       <div className="values__header">
//         <div className="section-label">Why Aurvexe</div>
//         <div className="section-title">
//           Built on <em>principles</em>
//         </div>
//       </div>

//       <div className="values__grid">
//         {values.map((v, i) => (
//           <div
//             className="values__item"
//             key={i}
//             style={{ animationDelay: `${i * 0.1}s` }}
//           >
//             <div className="values__item-top">
//               <span className="values__icon">{v.icon}</span>
//               <span className="values__num">0{i + 1}</span>
//             </div>
//             <div className="values__name">{v.title}</div>
//             <p className="values__desc">{v.desc}</p>
//             <div className="values__line" />
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }

// export default BrandValues
import React, { useRef, useEffect } from 'react'
import { values } from '../../data/data'
import './BrandValues.css'

const BrandValues = () => {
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
    <section className="values section reveal" ref={sectionRef}>
      <div className="values__header">
        <div className="section-label">Why Aurvexe</div>
        <div className="section-title">
          Built on <em>principles</em>
        </div>
      </div>

      <div className="values__grid">
        {values.map((v, i) => {
          const IconComponent = v.icon
          return (
            <div
              className="values__item"
              key={i}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="values__item-top">
                <span className="values__icon">
                  <IconComponent size={24} strokeWidth={1.2} />
                </span>
                <span className="values__num">0{i + 1}</span>
              </div>
              <div className="values__name">{v.title}</div>
              <p className="values__desc">{v.desc}</p>
              <div className="values__line" />
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default BrandValues