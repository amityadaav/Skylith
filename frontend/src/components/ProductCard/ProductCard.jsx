// import React, { useState } from 'react'
// import './ProductCard.css'

// const badgeColors = {
//   sale: 'badge--sale',
//   new:  'badge--new',
//   hot:  'badge--hot',
// }

// const ProductCard = ({ product }) => {
//   const [wished, setWished]   = useState(false)
//   const [adding, setAdding]   = useState(false)

//   const handleAddToCart = (e) => {
//     e.preventDefault()
//     setAdding(true)
//     setTimeout(() => setAdding(false), 1200)
//   }

//   const handleWish = (e) => {
//     e.preventDefault()
//     setWished((w) => !w)
//   }

//   const discount = product.originalPrice
//     ? Math.round((1 - product.price / product.originalPrice) * 100)
//     : null

//   return (
//     <div className="product-card">

//       {/* Image area */}
//       <div className="product-card__image">
//         <div className="product-card__img-bg">
//           <span className="product-card__icon">{product.icon}</span>
//         </div>

//         {product.badge && (
//           <span className={`product-card__badge ${badgeColors[product.badgeType] || ''}`}>
//             {product.badge}
//             {discount && product.badgeType === 'sale' ? ` −${discount}%` : ''}
//           </span>
//         )}

//         <button
//           className={`product-card__wish ${wished ? 'product-card__wish--active' : ''}`}
//           onClick={handleWish}
//           aria-label="Wishlist"
//         >
//           <svg width="15" height="15" viewBox="0 0 24 24" fill={wished ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
//             <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//           </svg>
//         </button>

//         <div className="product-card__overlay">
//           <button
//             className={`product-card__add-btn ${adding ? 'product-card__add-btn--added' : ''}`}
//             onClick={handleAddToCart}
//           >
//             {adding ? (
//               <>
//                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
//                   <polyline points="20 6 9 17 4 12" />
//                 </svg>
//                 Added!
//               </>
//             ) : (
//               '+ Add to Cart'
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Info area */}
//       <div className="product-card__info">
//         <div className="product-card__brand">{product.brand}</div>
//         <div className="product-card__name">{product.name}</div>
//         <div className="product-card__rating">
//           {'★'.repeat(Math.floor(product.rating))}
//           <span className="product-card__rating-count">({product.reviews})</span>
//         </div>
//         <div className="product-card__footer">
//           <div className="product-card__price">
//             ₹{product.price.toLocaleString('en-IN')}
//             {product.originalPrice && (
//               <span className="product-card__price-old">
//                 ₹{product.originalPrice.toLocaleString('en-IN')}
//               </span>
//             )}
//           </div>
//         </div>
//       </div>

//     </div>
//   )
// }

// export default ProductCard

import React, { useState } from 'react'
import './ProductCard.css'

const badgeColors = {
  sale: 'badge--sale',
  new:  'badge--new',
  hot:  'badge--hot',
}

const ProductCard = ({ product }) => {
  const [wished, setWished]   = useState(false)
  const [adding, setAdding]   = useState(false)
  const IconComponent = product.icon

  const handleAddToCart = (e) => {
    e.preventDefault()
    setAdding(true)
    setTimeout(() => setAdding(false), 1200)
  }

  const handleWish = (e) => {
    e.preventDefault()
    setWished((w) => !w)
  }

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null

  return (
    <div className="product-card">

      {/* Image area */}
      <div className="product-card__image">
        <div className="product-card__img-bg">
          <span className="product-card__icon">
            <IconComponent size={72} strokeWidth={0.8} />
          </span>
        </div>

        {product.badge && (
          <span className={`product-card__badge ${badgeColors[product.badgeType] || ''}`}>
            {product.badge}
            {discount && product.badgeType === 'sale' ? ` -${discount}%` : ''}
          </span>
        )}

        <button
          className={`product-card__wish ${wished ? 'product-card__wish--active' : ''}`}
          onClick={handleWish}
          aria-label="Wishlist"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill={wished ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        <div className="product-card__overlay">
          <button
            className={`product-card__add-btn ${adding ? 'product-card__add-btn--added' : ''}`}
            onClick={handleAddToCart}
          >
            {adding ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Added!
              </>
            ) : (
              '+ Add to Cart'
            )}
          </button>
        </div>
      </div>

      {/* Info area */}
      <div className="product-card__info">
        <div className="product-card__brand">{product.brand}</div>
        <div className="product-card__name">{product.name}</div>
        <div className="product-card__rating">
          {'★'.repeat(Math.floor(product.rating))}
          <span className="product-card__rating-count">({product.reviews})</span>
        </div>
        <div className="product-card__footer">
          <div className="product-card__price">
            Rs.{product.price.toLocaleString('en-IN')}
            {product.originalPrice && (
              <span className="product-card__price-old">
                Rs.{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
        </div>
      </div>

    </div>
  )
}

export default ProductCard