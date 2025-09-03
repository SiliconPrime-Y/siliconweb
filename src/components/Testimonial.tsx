import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface TestimonialData {
  id: number
  name: string
  title: string
  company: string
  quote: string
  logo: string
}

const Testimonial: React.FC = () => {
  const testimonials: TestimonialData[] = [
    {
      id: 1,
      name: "Jenny Wilson",
      title: "Founder",
      company: "Bridge Athletic",
      quote: "We are happy with the service and quality of the work the Silicon Prime has done for us.",
      logo: "BRIDGE™"
    },
    {
      id: 2,
      name: "Alex Thompson",
      title: "CTO",
      company: "TechFlow Solutions",
      quote: "Silicon Prime delivered exceptional results that exceeded our expectations. Their technical expertise is outstanding.",
      logo: "TECHFLOW"
    },
    {
      id: 3,
      name: "Sarah Chen",
      title: "Product Manager", 
      company: "InnovateCorp",
      quote: "The team at Silicon Prime transformed our vision into reality with incredible attention to detail and professionalism.",
      logo: "INNOVATE"
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section className="relative bg-black text-white py-20 lg:py-32 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-red-900 opacity-90"></div>
      
      {/* Content */}
      <div className="relative z-10 container-custom">
        <div className="max-w-6xl mx-auto">
          {/* Company Logo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="inline-block bg-white text-black px-6 py-3 rounded font-bold text-xl tracking-wide">
              {currentTestimonial.logo}
            </div>
          </motion.div>

          {/* Author Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-gray-300 text-lg mb-2">
              {currentTestimonial.name} - {currentTestimonial.title} of {currentTestimonial.company}
            </p>
          </motion.div>

          {/* Quote */}
          <motion.div
            key={currentTestimonial.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative mb-16"
          >
            {/* Opening Quote */}
            <div className="absolute -top-8 -left-4 text-8xl text-gray-600 font-serif">
              "
            </div>
            
            {/* Quote Text */}
            <blockquote className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight pl-8">
              {currentTestimonial.quote}
            </blockquote>
            
            {/* Closing Quote */}
            <div className="absolute -bottom-8 -right-4 text-8xl text-gray-600 font-serif">
              "
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center justify-between"
          >
            {/* Navigation Arrows */}
            <div className="flex space-x-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="w-12 h-12 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="w-12 h-12 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </div>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-white' : 'bg-gray-600'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Testimonial
