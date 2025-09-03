import React from 'react'
import { motion } from 'framer-motion'

const Header: React.FC = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-gray-100/95 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center"
          >
            <img 
              src="/logo.svg" 
              alt="Silicon Prime" 
              className="h-6 w-auto sm:h-7 lg:h-8"
            />
          </motion.div>

          {/* Center Text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hidden sm:flex items-center space-x-2 text-gray-500 text-sm font-medium tracking-wide"
          >
            <span>PROFESSIONAL</span>
            <img 
              src="/Frame251.svg" 
              alt="Divider" 
              className="h-2 w-2"
            />
            <span>DEDICATED</span>
          </motion.div>

          {/* Hamburger Menu */}
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center justify-center w-8 h-8 group"
            aria-label="Menu"
          >
            <img 
              src="/menu-3 1.svg" 
              alt="Menu" 
              className="h-6 w-6 transition-all duration-200 group-hover:opacity-75"
            />
          </motion.button>

        </div>
      </div>
    </motion.header>
  )
}

export default Header
