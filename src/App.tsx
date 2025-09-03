import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Testimonial from './components/Testimonial'
import Portfolio from './components/Portfolio'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <Hero />
      <Testimonial />
      <Portfolio />
    </div>
  )
}

export default App
