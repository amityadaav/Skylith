import React, { useEffect, useRef } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Ticker from './components/Ticker/Ticker'
import Category from './components/Category/Category'
import FeaturedProducts from './components/FeaturedProducts/FeaturedProducts'
import PromoBanner from './components/PromoBanner/PromoBanner'
import BrandValues from './components/BrandValues/BrandValues'
import Newsletter from './components/Newsletter/Newsletter'
import Footer from './components/Footer/Footer'
import Cursor from './components/Cursor/Cursor'
import './App.css'

function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <Category />
      <FeaturedProducts />
      <PromoBanner />
      <BrandValues />
      <Newsletter />
    </>
  )
}

function App() {
  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = document.querySelectorAll('.reveal')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      <Cursor />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
