import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCw, Heart } from 'lucide-react';

const CarouselModal = ({ isOpen, onClose, config }) => {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);

  useEffect(() => {
    if (isOpen && autoSpin) {
      const interval = setInterval(() => {
        spinCarousel();
      }, 4000);
      return () => clearInterval(interval);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, autoSpin, currentMessage]);

  const spinCarousel = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    setTimeout(() => {
      setCurrentMessage((prev) => (prev + 1) % config.messages.length);
      setIsSpinning(false);
    }, 800);
  };

  const handleManualSpin = () => {
    setAutoSpin(false);
    spinCarousel();
    // Resume auto-spin after manual interaction
    setTimeout(() => setAutoSpin(true), 8000);
  };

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
          className="relative bg-gradient-to-br from-christmas-cream to-yellow-50 rounded-2xl shadow-2xl max-w-2xl p-8"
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
            Daily Reminders 💝
          </motion.h2>

          {/* Carousel Container */}
          <div className="relative h-80 flex items-center justify-center">
            {/* Carousel Base */}
            <motion.div
              className="relative w-64 h-64 rounded-full bg-gradient-to-br from-christmas-gold to-yellow-400 shadow-2xl"
              animate={{ 
                rotate: isSpinning ? 360 : 0,
                scale: isSpinning ? 1.05 : 1
              }}
              transition={{ 
                rotate: { duration: 0.8, ease: "easeInOut" },
                scale: { duration: 0.8, ease: "easeInOut" }
              }}
            >
              {/* Center Hub */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-christmas-red rounded-full shadow-lg flex items-center justify-center">
                <Heart size={24} className="text-white" />
              </div>

              {/* Message Cards around the carousel */}
              {config.messages.map((message, index) => {
                const angle = (index * 360) / config.messages.length;
                const isActive = index === currentMessage;
                
                return (
                  <motion.div
                    key={index}
                    className={`absolute w-20 h-20 rounded-lg shadow-lg flex items-center justify-center text-center text-xs font-medium transition-all duration-500 ${
                      isActive 
                        ? 'bg-white text-christmas-red scale-110 z-10' 
                        : 'bg-christmas-cream text-gray-600 scale-90'
                    }`}
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-100px) rotate(-${angle}deg)`,
                    }}
                    animate={{
                      scale: isActive ? 1.1 : 0.9,
                      opacity: isActive ? 1 : 0.7,
                    }}
                  >
                    <div className="p-2">
                      {message.split(' ').slice(0, 3).join(' ')}...
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Decorative Elements */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-christmas-gold rounded-full"
                style={{
                  top: `${30 + Math.sin(i * 0.785) * 40}%`,
                  left: `${50 + Math.cos(i * 0.785) * 40}%`,
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>

          {/* Current Message Display */}
          <motion.div
            className="bg-white rounded-2xl p-6 shadow-lg mt-6"
            key={currentMessage}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-lg text-center text-gray-800 font-medium">
              {config.messages[currentMessage]}
            </p>
          </motion.div>

          {/* Spin Button */}
          <div className="flex justify-center mt-6">
            <motion.button
              onClick={handleManualSpin}
              disabled={isSpinning}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all ${
                isSpinning
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-christmas-red text-white hover:bg-red-700 hover:scale-105'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: isSpinning ? 360 : 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <RotateCw size={20} />
              </motion.div>
              <span>{isSpinning ? 'Spinning...' : 'Spin for Another!'}</span>
            </motion.button>
          </div>

          {/* Progress Indicator */}
          <div className="flex justify-center mt-4 space-x-2">
            {config.messages.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentMessage 
                    ? 'bg-christmas-red scale-125' 
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CarouselModal;