import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <motion.section 
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-900 via-blue-800 to-teal-900"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      {/* Stars Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {Math.random() > 0.7 ? (
              <div className="w-1 h-1 bg-yellow-200 rounded-full" />
            ) : (
              <div className="text-yellow-200 text-xs">✦</div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="text-center z-10 px-4">
        <motion.div
          className="relative bg-gradient-to-r from-blue-800 to-blue-900 px-12 py-8 rounded-3xl border-4 border-yellow-400 shadow-2xl"
          initial={{ y: 50, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ 
            duration: 1.2, 
            delay: 0.5,
            type: "spring",
            stiffness: 100
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-800 to-blue-900 rounded-3xl opacity-90"></div>
          
          <div className="relative">
            <motion.h1 
              className="font-serif text-5xl md:text-7xl font-bold text-yellow-300 mb-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              Merry Christmas,
            </motion.h1>
            
            <motion.h2 
              className="font-serif text-4xl md:text-6xl font-bold text-yellow-200 mb-6"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
            >
              Shreeya! 🎄
            </motion.h2>

            <motion.p 
              className="text-xl md:text-2xl text-yellow-100 opacity-90 max-w-2xl mx-auto"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.9 }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              A special collection of gifts made just for you ✨
            </motion.p>
          </div>

          {/* Decorative corners */}
          <motion.div 
            className="absolute -top-3 -left-3 text-yellow-400 text-3xl"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            ❄
          </motion.div>
          <motion.div 
            className="absolute -top-3 -right-3 text-yellow-400 text-3xl"
            animate={{ rotate: [360, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            ❄
          </motion.div>
          <motion.div 
            className="absolute -bottom-3 -left-3 text-yellow-400 text-3xl"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          >
            ❄
          </motion.div>
          <motion.div 
            className="absolute -bottom-3 -right-3 text-yellow-400 text-3xl"
            animate={{ rotate: [360, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
          >
            ❄
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default HeroSection;