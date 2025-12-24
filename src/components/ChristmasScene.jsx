import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Snowfall from 'react-snowfall';
import ImageModal from './modals/ImageModal';
import LetterModal from './modals/LetterModal';
import FlowerModal from './modals/FlowerModal';
import CarouselModal from './modals/CarouselModal';
import { giftConfig } from '../config/giftConfig';

const ChristmasScene = () => {
  const [activeModal, setActiveModal] = useState(null);
  const [modalConfig, setModalConfig] = useState(null);

  const handleGiftClick = (config) => {
    setModalConfig(config);
    setActiveModal(config.type);
  };

  const closeModal = () => {
    setActiveModal(null);
    setModalConfig(null);
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-blue-900 via-blue-800 to-teal-900 overflow-hidden">
      {/* Stars Background */}
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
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

      {/* Snow Effect */}
      <Snowfall
        color="white"
        snowflakeCount={80}
        style={{
          position: 'fixed',
          width: '100vw',
          height: '100vh',
          zIndex: 1
        }}
      />

      {/* Main Content Container */}
      <div className="relative h-screen flex items-center justify-center z-10">
        
        {/* Decorative Title Frame */}
        <motion.div
          className="absolute top-16 left-1/2 transform -translate-x-1/2 z-20"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="relative bg-gradient-to-r from-blue-800 to-blue-900 px-8 py-4 rounded-2xl border-4 border-yellow-400 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-800 to-blue-900 rounded-2xl opacity-90"></div>
            <div className="relative text-center">
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-yellow-300 mb-2">
                Merry Christmas, Shreeya!
              </h1>
              <p className="text-lg text-yellow-100">
                A special collection of gifts made just for you ✨
              </p>
            </div>
            {/* Decorative corners */}
            <div className="absolute -top-2 -left-2 text-yellow-400 text-2xl">❄</div>
            <div className="absolute -top-2 -right-2 text-yellow-400 text-2xl">❄</div>
            <div className="absolute -bottom-2 -left-2 text-yellow-400 text-2xl">❄</div>
            <div className="absolute -bottom-2 -right-2 text-yellow-400 text-2xl">❄</div>
          </div>
        </motion.div>

        {/* Christmas Tree - Right Side */}
        <motion.div
          className="absolute right-16 top-1/2 transform -translate-y-1/2"
          initial={{ scale: 0, x: 100 }}
          animate={{ scale: 1, x: 0 }}
          transition={{ duration: 1.5, delay: 1 }}
        >
          <svg width="150" height="200" viewBox="0 0 150 200" className="drop-shadow-lg">
            {/* Tree Layers */}
            <polygon points="75,20 55,70 95,70" fill="#16A34A" />
            <polygon points="75,50 45,100 105,100" fill="#15803D" />
            <polygon points="75,80 35,130 115,130" fill="#16A34A" />
            <polygon points="75,110 25,160 125,160" fill="#15803D" />
            
            {/* Tree Trunk */}
            <rect x="67" y="160" width="16" height="30" fill="#92400E" />
            
            {/* Star on top */}
            <polygon points="75,10 78,20 88,20 80,26 83,36 75,30 67,36 70,26 62,20 72,20" fill="#F59E0B" />
            
            {/* Christmas Lights */}
            {[
              { cx: 70, cy: 45, color: "#DC2626" },
              { cx: 80, cy: 50, color: "#F59E0B" },
              { cx: 60, cy: 75, color: "#FFFFFF" },
              { cx: 90, cy: 80, color: "#DC2626" },
              { cx: 50, cy: 105, color: "#F59E0B" },
              { cx: 100, cy: 110, color: "#FFFFFF" },
              { cx: 40, cy: 135, color: "#DC2626" },
              { cx: 110, cy: 140, color: "#F59E0B" },
            ].map((light, index) => (
              <motion.circle
                key={index}
                cx={light.cx}
                cy={light.cy}
                r="3"
                fill={light.color}
                animate={{ 
                  opacity: [0.7, 1, 0.7],
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2
                }}
              />
            ))}
          </svg>
        </motion.div>

        {/* Snowman - Left Side */}
        <motion.div
          className="absolute left-16 top-1/2 transform -translate-y-1/2"
          initial={{ scale: 0, x: -100 }}
          animate={{ scale: 1, x: 0 }}
          transition={{ duration: 1.5, delay: 1.2 }}
        >
          <svg width="120" height="160" viewBox="0 0 120 160">
            {/* Snowman Body */}
            <circle cx="60" cy="120" r="30" fill="white" stroke="#ddd" strokeWidth="2" />
            <circle cx="60" cy="80" r="25" fill="white" stroke="#ddd" strokeWidth="2" />
            <circle cx="60" cy="45" r="20" fill="white" stroke="#ddd" strokeWidth="2" />
            
            {/* Eyes */}
            <circle cx="55" cy="40" r="2" fill="black" />
            <circle cx="65" cy="40" r="2" fill="black" />
            
            {/* Carrot Nose */}
            <polygon points="60,45 70,47 60,49" fill="orange" />
            
            {/* Smile */}
            <path d="M 52 52 Q 60 58 68 52" stroke="black" strokeWidth="2" fill="none" />
            
            {/* Hat */}
            <rect x="45" y="20" width="30" height="20" fill="black" />
            <rect x="42" y="38" width="36" height="4" fill="black" />
            
            {/* Buttons */}
            <circle cx="60" cy="70" r="2" fill="black" />
            <circle cx="60" cy="80" r="2" fill="black" />
            <circle cx="60" cy="90" r="2" fill="black" />
            
            {/* Scarf */}
            <rect x="45" y="60" width="30" height="8" fill="#DC2626" />
            <rect x="75" y="55" width="15" height="6" fill="#DC2626" />
            
            {/* Arms */}
            <line x1="30" y1="75" x2="45" y2="80" stroke="#92400E" strokeWidth="3" />
            <line x1="75" y1="80" x2="90" y2="75" stroke="#92400E" strokeWidth="3" />
          </svg>
        </motion.div>

        {/* Reindeer - Top Right */}
        <motion.div
          className="absolute right-32 top-32"
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, delay: 1.5 }}
        >
          <svg width="100" height="80" viewBox="0 0 100 80">
            {/* Reindeer Body */}
            <ellipse cx="50" cy="50" rx="25" ry="15" fill="#8B4513" />
            
            {/* Head */}
            <ellipse cx="25" cy="35" rx="12" ry="10" fill="#8B4513" />
            
            {/* Antlers */}
            <path d="M20,25 L15,15 M25,25 L30,15 M18,20 L12,18 M27,20 L33,18" 
                  stroke="#654321" strokeWidth="2" fill="none" />
            
            {/* Eye */}
            <circle cx="22" cy="33" r="2" fill="black" />
            
            {/* Red Nose */}
            <circle cx="15" cy="38" r="3" fill="#DC2626" />
            
            {/* Legs */}
            <rect x="35" y="60" width="3" height="15" fill="#8B4513" />
            <rect x="45" y="60" width="3" height="15" fill="#8B4513" />
            <rect x="55" y="60" width="3" height="15" fill="#8B4513" />
            <rect x="65" y="60" width="3" height="15" fill="#8B4513" />
            
            {/* Christmas Lights on Antlers */}
            <circle cx="15" cy="15" r="2" fill="#F59E0B" />
            <circle cx="30" cy="15" r="2" fill="#DC2626" />
          </svg>
        </motion.div>

        {/* Floating Christmas Ornaments */}
        <motion.div
          className="absolute top-20 left-20"
          animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="w-8 h-8 bg-gradient-to-b from-red-400 to-red-600 rounded-full relative">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-400 rounded-sm"></div>
          </div>
        </motion.div>

        <motion.div
          className="absolute top-32 right-20"
          animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        >
          <div className="w-6 h-6 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full relative">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-red-400 rounded-sm"></div>
          </div>
        </motion.div>

        {/* Interactive Gift Boxes */}
        {Object.values(giftConfig).map((config, index) => {
          const positions = [
            'bottom-20 left-20',      // box1 - Nanami
            'bottom-32 left-1/2 transform -translate-x-20', // box2 - Zoro  
            'bottom-20 left-1/2 transform -translate-x-1/2', // box5 - Letter (center, larger)
            'bottom-32 left-1/2 transform translate-x-4',    // box3 - Flowers
            'bottom-20 right-20'      // box4 - Reminders
          ];
          
          const sizes = config.size === 'large' ? 'w-24 h-24' : 'w-20 h-20';
          
          return (
            <motion.div
              key={config.id}
              className={`absolute ${positions[index]} ${sizes} cursor-pointer`}
              onClick={() => handleGiftClick(config)}
              initial={{ scale: 0, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: 2 + index * 0.2,
                type: "spring"
              }}
              whileHover={{ 
                scale: 1.1,
                rotateY: 15,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              {/* 3D Gift Box */}
              <div className="relative w-full h-full" style={{ perspective: '1000px' }}>
                {/* Main Box */}
                <div className="relative w-full h-full bg-gradient-to-br from-red-600 to-red-800 rounded-lg border-4 border-yellow-400 shadow-xl">
                  {/* Ribbon Vertical */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-4 h-full bg-gradient-to-b from-yellow-400 to-yellow-600"></div>
                  {/* Ribbon Horizontal */}
                  <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full h-4 bg-gradient-to-r from-yellow-400 to-yellow-600"></div>
                  
                  {/* Bow */}
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                    <div className="w-6 h-4 bg-gradient-to-b from-yellow-300 to-yellow-500 rounded-full relative">
                      <div className="absolute -left-1 -top-1 w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="absolute -right-1 -top-1 w-3 h-3 bg-yellow-400 rounded-full"></div>
                    </div>
                  </div>
                  
                  {/* Gift Tag */}
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                    <div className="bg-yellow-100 px-2 py-1 rounded text-xs font-medium text-red-800 shadow-md">
                      For Shreeya
                    </div>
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
              </div>
            </motion.div>
          );
        })}

        {/* Magical Sparkles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-yellow-300 opacity-70"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 360],
              scale: [1, 1.3, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            ✨
          </motion.div>
        ))}
      </div>

      {/* Modals */}
      <ImageModal
        isOpen={activeModal === 'image'}
        onClose={closeModal}
        config={modalConfig}
      />
      
      <LetterModal
        isOpen={activeModal === 'letter'}
        onClose={closeModal}
        config={modalConfig}
      />
      
      <FlowerModal
        isOpen={activeModal === 'flowers'}
        onClose={closeModal}
        config={modalConfig}
      />
      
      <CarouselModal
        isOpen={activeModal === 'carousel'}
        onClose={closeModal}
        config={modalConfig}
      />
    </section>
  );
};

export default ChristmasScene;