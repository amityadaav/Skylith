// // import React, { useEffect, useRef } from 'react'
// // import { Link } from 'react-router-dom'
// // import './Hero.css'

// // const stats = [
// //   { value: '12K', suffix: '+', label: 'Products' },
// //   { value: '4.9', suffix: '★', label: 'Rating' },
// //   { value: '80K', suffix: '+', label: 'Customers' },
// // ]

// // const Hero = () => {
// //   const heroRef = useRef(null)

// //   useEffect(() => {
// //     const onMouseMove = (e) => {
// //       if (!heroRef.current) return
// //       const { clientX, clientY } = e
// //       const x = (clientX / window.innerWidth - 0.5) * 20
// //       const y = (clientY / window.innerHeight - 0.5) * 20
// //       heroRef.current.style.setProperty('--mx', `${x}px`)
// //       heroRef.current.style.setProperty('--my', `${y}px`)
// //     }
// //     window.addEventListener('mousemove', onMouseMove)
// //     return () => window.removeEventListener('mousemove', onMouseMove)
// //   }, [])

// //   return (
// //     <section className="hero" ref={heroRef}>
// //       {/* Left */}
// //       <div className="hero__left">
// //         <div className="hero__badge">
// //           <span className="hero__badge-dot" />
// //           New Collection 2026
// //         </div>

// //         <h1 className="hero__title">
// //           Wear
// //           <span className="hero__title-accent">The Sky</span>
// //           <span className="hero__title-sub">— elevate every moment</span>
// //         </h1>

// //         <p className="hero__desc">
// //           SkyLith is where fashion meets the infinite. Curated collections for
// //           the modern soul — from sharp menswear to fluid women's fashion, bold
// //           footwear, and beyond.
// //         </p>

// //         <div className="hero__cta">
// //           <Link to="/shop" className="btn-primary">
// //             Shop Now
// //             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
// //               <path d="M5 12h14M12 5l7 7-7 7" />
// //             </svg>
// //           </Link>
// //           <Link to="/lookbook" className="btn-outline">
// //             Explore Looks
// //           </Link>
// //         </div>

// //         <div className="hero__stats">
// //           {stats.map((s) => (
// //             <div key={s.label} className="hero__stat">
// //               <div className="hero__stat-value">
// //                 {s.value}<span>{s.suffix}</span>
// //               </div>
// //               <div className="hero__stat-label">{s.label}</div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Right - Visual */}
// //       <div className="hero__right">
// //         <div className="hero__visual">
// //           <div className="hero__orb hero__orb--1" />
// //           <div className="hero__orb hero__orb--2" />

// //           <div className="hero__frame-wrap">
// //             <div className="hero__frame">
// //               <div className="hero__frame-grid" />
// //               <div className="hero__model-icon">👗</div>
// //               <div className="hero__frame-shine" />
// //             </div>

// //             <div className="hero__tag hero__tag--tl">
// //               <div className="hero__tag-label">Trending</div>
// //               <div className="hero__tag-value">Celestial Linen</div>
// //             </div>

// //             <div className="hero__tag hero__tag--br">
// //               <div className="hero__tag-label">Starting at</div>
// //               <div className="hero__tag-value">₹ 999</div>
// //             </div>
// //           </div>

// //           {/* Decorative rings */}
// //           <div className="hero__ring hero__ring--1" />
// //           <div className="hero__ring hero__ring--2" />
// //         </div>
// //       </div>

// //       {/* Scroll indicator */}
// //       <div className="hero__scroll-hint">
// //         <div className="hero__scroll-line" />
// //         <span>Scroll</span>
// //       </div>
// //     </section>
// //   )
// // }

// // export default Hero
// import React, { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import "./Hero.css";

// // ✅ React Icons
// import { FaTshirt, FaShoppingBag, FaShoePrints } from "react-icons/fa";
// import { GiLargeDress } from "react-icons/gi";
// import { MdChildCare } from "react-icons/md";

// // ✅ Categories with icons
// const categories = [
//   { icon: <GiLargeDress />, name: "Women", color: "#ff6b81" },
//   { icon: <FaTshirt />, name: "Men", color: "#1e90ff" },
//   { icon: <MdChildCare />, name: "Kids", color: "#feca57" },
//   { icon: <FaShoePrints />, name: "Footwear", color: "#2ed573" },
//   { icon: <FaShoppingBag />, name: "Accessories", color: "#a55eea" },
// ];

// // ✅ Stats
// const stats = [
//   { value: "12K", suffix: "+", label: "Products" },
//   { value: "4.9", suffix: "★", label: "Rating" },
//   { value: "80K", suffix: "+", label: "Customers" },
// ];

// const Hero = () => {
//   const heroRef = useRef(null);
//   const [index, setIndex] = useState(0);

//   // 🔥 Mouse parallax effect
//   useEffect(() => {
//     const onMouseMove = (e) => {
//       if (!heroRef.current) return;
//       const { clientX, clientY } = e;
//       const x = (clientX / window.innerWidth - 0.5) * 20;
//       const y = (clientY / window.innerHeight - 0.5) * 20;
//       heroRef.current.style.setProperty("--mx", `${x}px`);
//       heroRef.current.style.setProperty("--my", `${y}px`);
//     };

//     window.addEventListener("mousemove", onMouseMove);
//     return () => window.removeEventListener("mousemove", onMouseMove);
//   }, []);

//   // 🔥 Auto change category every 2 sec
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % categories.length);
//     }, 2000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section className="hero" ref={heroRef}>
//       {/* LEFT */}
//       <div className="hero__left">
//         <div className="hero__badge">
//           <span className="hero__badge-dot" />
//           New Collection 2026
//         </div>

//         <h1 className="hero__title">
//           Wear
//           <span className="hero__title-accent">The Sky</span>
//           <span className="hero__title-sub">— elevate every moment</span>
//         </h1>

//         <p className="hero__desc">
//           SkyLith is where fashion meets the infinite. Curated collections for
//           the modern soul — from sharp menswear to fluid women's fashion, bold
//           footwear, and beyond.
//         </p>

//         <div className="hero__cta">
//           <Link to="/shop" className="btn-primary">
//             Shop Now
//           </Link>
//           <Link to="/lookbook" className="btn-outline">
//             Explore Looks
//           </Link>
//         </div>

//         <div className="hero__stats">
//           {stats.map((s) => (
//             <div key={s.label} className="hero__stat">
//               <div className="hero__stat-value">
//                 {s.value}
//                 <span>{s.suffix}</span>
//               </div>
//               <div className="hero__stat-label">{s.label}</div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* RIGHT */}
//       <div className="hero__right">
//         <div className="hero__visual">
//           <div className="hero__orb hero__orb--1" />
//           <div className="hero__orb hero__orb--2" />

//           <div className="hero__frame-wrap">
//             <div className="hero__frame">
//               <div className="hero__frame-grid" />

//               {/* ✅ Auto-changing ICON */}
//               <div
//                 className="hero__model-icon"
//                 style={{ color: categories[index].color }}
//               >
//                 {categories[index].icon}
//                 <span className="hero__category-name">
//                   {categories[index].name}
//                 </span>
//               </div>

//               <div className="hero__frame-shine" />
//             </div>

//             <div className="hero__tag hero__tag--tl">
//               <div className="hero__tag-label">Trending</div>
//               <div className="hero__tag-value">
//                 {categories[index].name} Style
//               </div>
//             </div>

//             <div className="hero__tag hero__tag--br">
//               <div className="hero__tag-label">Starting at</div>
//               <div className="hero__tag-value">₹ 999</div>
//             </div>
//           </div>

//           <div className="hero__ring hero__ring--1" />
//           <div className="hero__ring hero__ring--2" />
//         </div>
//       </div>

//       {/* Scroll */}
//       <div className="hero__scroll-hint">
//         <div className="hero__scroll-line" />
//         <span>Scroll</span>
//       </div>
//     </section>
//   );
// };

// export default Hero;

import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

import { FaTshirt, FaShoppingBag, FaShoePrints } from "react-icons/fa";
import { GiLargeDress } from "react-icons/gi";
import { MdChildCare } from "react-icons/md";

const categories = [
  { icon: <GiLargeDress />, name: "Women", color: "#c9a96e" },
  { icon: <FaTshirt />, name: "Men", color: "#a8c4d4" },
  { icon: <MdChildCare />, name: "Kids", color: "#e8c97e" },
  { icon: <FaShoePrints />, name: "Footwear", color: "#b8d4b8" },
  { icon: <FaShoppingBag />, name: "Accessories", color: "#d4b8d4" },
];

const stats = [
  { value: "12K", suffix: "+", label: "Products" },
  { value: "4.9", suffix: "★", label: "Rating" },
  { value: "80K", suffix: "+", label: "Customers" },
];

const Hero = () => {
  const heroRef = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;
      heroRef.current.style.setProperty("--mx", `${x}px`);
      heroRef.current.style.setProperty("--my", `${y}px`);
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % categories.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      {/* LEFT */}
      <div className="hero__left">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          New Collection 2026
        </div>

        <h1 className="hero__title">
          Wear
          <span className="hero__title-accent">The Future</span>
          <span className="hero__title-sub">— elevate every moment</span>
        </h1>

        <p className="hero__desc">
          Aurvexe is where fashion meets the infinite. Curated collections for
          the modern soul — from sharp menswear to fluid women's fashion, bold
          footwear, and beyond.
        </p>

        <div className="hero__cta">
          <Link to="/shop" className="btn-primary">
            Shop Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link to="/lookbook" className="btn-outline">
            Explore Looks
          </Link>
        </div>

        <div className="hero__stats">
          {stats.map((s) => (
            <div key={s.label} className="hero__stat">
              <div className="hero__stat-value">
                {s.value}
                <span>{s.suffix}</span>
              </div>
              <div className="hero__stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT */}
      <div className="hero__right">
        <div className="hero__visual">
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />

          <div className="hero__frame-wrap">
            <div className="hero__frame">
              <div className="hero__frame-grid" />

              <div
                className="hero__model-icon"
                style={{ color: categories[index].color }}
              >
                {categories[index].icon}
                <span className="hero__category-name">
                  {categories[index].name}
                </span>
              </div>

              <div className="hero__frame-shine" />
            </div>

            <div className="hero__tag hero__tag--tl">
              <div className="hero__tag-label">Trending</div>
              <div className="hero__tag-value">
                {categories[index].name} Style
              </div>
            </div>

            <div className="hero__tag hero__tag--br">
              <div className="hero__tag-label">Starting at</div>
              <div className="hero__tag-value">₹ 999</div>
            </div>
          </div>

          <div className="hero__ring hero__ring--1" />
          <div className="hero__ring hero__ring--2" />
        </div>
      </div>

      {/* Scroll */}
      <div className="hero__scroll-hint">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
};

export default Hero;