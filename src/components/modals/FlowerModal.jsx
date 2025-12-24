import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';
import { flowers } from '../../config/giftConfig';

const FlowerModal = ({ isOpen, onClose, config }) => {
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Show message after flowers bloom
      setTimeout(() => setShowMessage(true), 2000);
    } else {
      setShowMessage(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative bg-gradient-to-br from-green-50 to-pink-50 rounded-2xl shadow-2xl max-w-2xl p-8"
          initial={{ scale: 0.5, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.5, opacity: 0, y: 50 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white hover:bg-opacity-50 rounded-full transition-colors z-10"
          >
            <X size={24} className="text-gray-600" />
          </button>

          {/* Title */}
          <motion.h2
            className="text-3xl font-serif font-bold text-center text-christmas-red mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            A Bouquet for You
          </motion.h2>

          {/* Flower Container */}
          <div className="relative h-64 flex items-end justify-center">
            {/* Vase */}
            <motion.div
              className="absolute bottom-0 w-24 h-16 bg-gradient-to-b from-blue-200 to-blue-400 rounded-b-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            />

            {/* Flowers */}
            {flowers.map((flower, index) => (
              <motion.div
                key={index}
                className="absolute bottom-16"
                style={{ 
                  left: `${30 + index * 10}%`,
                  zIndex: flowers.length - index
                }}
                initial={{ 
                  scale: 0, 
                  rotate: -180,
                  y: 50
                }}
                animate={{ 
                  scale: 1, 
                  rotate: 0,
                  y: 0
                }}
                transition={{ 
                  delay: 0.8 + flower.delay,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 200
                }}
              >
                {/* Stem */}
                <div className="w-1 h-20 bg-green-500 mx-auto mb-2" />
                
                {/* Flower */}
                <motion.div
                  className="relative"
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    y: [0, -2, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {flower.type === 'rose' && (
                    <div className="w-8 h-8 rounded-full relative" style={{ backgroundColor: flower.color }}>
                      <div className="absolute inset-1 rounded-full bg-white bg-opacity-30" />
                      <div className="absolute inset-2 rounded-full bg-white bg-opacity-20" />
                    </div>
                  )}
                  
                  {flower.type === 'tulip' && (
                    <div className="w-6 h-10 relative" style={{ backgroundColor: flower.color }}>
                      <div 
                        className="w-full h-full rounded-t-full"
                        style={{ backgroundColor: flower.color }}
                      />
                    </div>
                  )}
                  
                  {flower.type === 'lily' && (
                    <div className="relative">
                      {[...Array(6)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-3 h-8 rounded-full origin-bottom"
                          style={{ 
                            backgroundColor: flower.color,
                            transform: `rotate(${i * 60}deg)`,
                            transformOrigin: 'center bottom'
                          }}
                        />
                      ))}
                    </div>
                  )}
                </motion.div>

                {/* Leaves */}
                <motion.div
                  className="absolute bottom-8 -left-2 w-4 h-6 bg-green-400 rounded-full transform rotate-45"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + flower.delay }}
                />
                <motion.div
                  className="absolute bottom-6 -right-2 w-4 h-6 bg-green-400 rounded-full transform -rotate-45"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + flower.delay }}
                />
              </motion.div>
            ))}

            {/* Floating Hearts */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-pink-400"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 40}%`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  y: [0, -20, -40]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: 2 + Math.random() * 2,
                }}
              >
                <Heart size={16} fill="currentColor" />
              </motion.div>
            ))}
          </div>

          {/* Message */}
          <AnimatePresence>
            {showMessage && (
              <motion.div
                className="text-center mt-8"
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <div className="bg-white bg-opacity-80 rounded-2xl p-6 shadow-lg">
                  <motion.p
                    className="text-2xl font-handwriting text-christmas-red mb-4"
                    animate={{ 
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    {config.message}
                  </motion.p>
                  <div className="flex justify-center space-x-2">
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ 
                          scale: [1, 1.2, 1],
                          rotate: [0, 10, -10, 0]
                        }}
                        transition={{ 
                          duration: 1,
                          repeat: Infinity,
                          delay: i * 0.2
                        }}
                      >
                        ❤️
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FlowerModal;