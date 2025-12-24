import React from 'react';
import { motion } from 'framer-motion';

const GiftBox = ({ config, onClick, style }) => {
  const sizeClasses = {
    medium: 'w-20 h-20 md:w-24 md:h-24',
    large: 'w-28 h-28 md:w-32 md:h-32'
  };

  return (
    <motion.div
      className={`relative ${sizeClasses[config.size]} ${style}`}
      onClick={() => onClick(config)}
      initial={{ scale: 0, rotate: -10, y: 50 }}
      animate={{ scale: 1, rotate: 0, y: 0 }}
      transition={{ 
        duration: 0.8, 
        delay: Math.random() * 0.5 + 2,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.1,
        rotateY: 15,
        transition: { duration: 0.3 }
      }}
      whileTap={{ scale: 0.95 }}
      style={{ perspective: '1000px' }}
    >
      {/* 3D Gift Box */}
      <div className="gift-box-3d w-full h-full cursor-pointer">
        {/* Front Face */}
        <div className="gift-box-face gift-box-front rounded-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-christmas-red to-red-700 rounded-lg"></div>
          {/* Ribbon Vertical */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3 h-full bg-christmas-gold"></div>
          {/* Ribbon Horizontal */}
          <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full h-3 bg-christmas-gold"></div>
        </div>
        
        {/* Top Face */}
        <div className="gift-box-face gift-box-top rounded-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-christmas-gold to-yellow-600 rounded-lg"></div>
          {/* Bow */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-4 h-3 bg-red-600 rounded-full relative">
              <div className="absolute -left-1 -top-1 w-2 h-2 bg-red-700 rounded-full"></div>
              <div className="absolute -right-1 -top-1 w-2 h-2 bg-red-700 rounded-full"></div>
            </div>
          </div>
        </div>
        
        {/* Right Face */}
        <div className="gift-box-face gift-box-right rounded-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-red-700 to-red-800 rounded-lg"></div>
          <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full h-3 bg-yellow-600"></div>
        </div>
      </div>

      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-lg pointer-events-none"
        animate={{
          boxShadow: [
            '0 0 20px rgba(245, 158, 11, 0.5)',
            '0 0 30px rgba(245, 158, 11, 0.8)',
            '0 0 20px rgba(245, 158, 11, 0.5)'
          ]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Sparkle Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${20 + i * 20}%`,
              top: `${20 + i * 15}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default GiftBox;