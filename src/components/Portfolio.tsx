import React from 'react'
import { motion } from 'framer-motion'

const Portfolio: React.FC = () => {
  return (
    <section className="relative bg-red-600 py-20 lg:py-32 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        {/* Top right leaf */}
        <motion.img
          initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          src="/leaf_right.png"
          alt=""
          className="absolute top-8 right-8 lg:top-16 lg:right-16 w-16 h-16 lg:w-24 lg:h-24"
        />

        {/* Bottom right leaf */}
        <motion.img
          initial={{ opacity: 0, scale: 0.8, rotate: 15 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: true }}
          src="/leaf_left.png"
          alt=""
          className="absolute bottom-8 right-8 lg:bottom-16 lg:right-16 w-16 h-16 lg:w-24 lg:h-24"
        />

        {/* Bottom left tomato */}
        <motion.img
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
          src="/tomato.png"
          alt=""
          className="absolute bottom-8 left-8 lg:bottom-16 lg:left-16 w-16 h-16 lg:w-24 lg:h-24"
        />

        {/* Additional decorative circles */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-1/4 w-8 h-8 bg-red-400 rounded-full opacity-30"
        />
        
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/3 right-1/3 w-6 h-6 bg-red-300 rounded-full opacity-40"
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 container-custom">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Left side - Project info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1 text-white"
          >
            <div className="mb-8">
              <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6">
                BJs Restaurant
              </h2>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium border border-white/30">
                  Development
                </span>
                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium border border-white/30">
                  UX Design
                </span>
              </div>
            </div>

            {/* Project description */}
            <div className="space-y-4 text-lg leading-relaxed opacity-90">
              <p>
                A comprehensive restaurant website featuring online ordering, menu management, 
                and customer loyalty programs. Built with modern web technologies to deliver 
                a seamless dining experience.
              </p>
              
              <p>
                Our team developed a responsive design that showcases the restaurant's menu, 
                daily specials, and promotional offers while maintaining excellent performance 
                across all devices.
              </p>
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 bg-white text-red-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              View Case Study
            </motion.button>
          </motion.div>

          {/* Right side - Laptop showcase */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="relative max-w-2xl mx-auto">
              {/* Laptop image */}
              <motion.img
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                src="/laptop.png"
                alt="BJs Restaurant website on laptop"
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
              
              {/* Floating elements animation */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-400 rounded-full opacity-80 blur-sm"
              />
              
              <motion.div
                animate={{
                  y: [0, 15, 0],
                  rotate: [0, -3, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute -bottom-6 -left-6 w-8 h-8 bg-green-400 rounded-full opacity-70 blur-sm"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom navigation or stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-white/20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-3xl font-bold mb-2">150%</div>
              <div className="text-sm opacity-80">Online Orders Increase</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">98%</div>
              <div className="text-sm opacity-80">User Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">45%</div>
              <div className="text-sm opacity-80">Faster Load Time</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">200K+</div>
              <div className="text-sm opacity-80">Monthly Visitors</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio
