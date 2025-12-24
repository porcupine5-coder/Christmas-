import React from 'react';
import { motion } from 'framer-motion';

const ChristmasTree = () => {
  return (
    <motion.div 
      className="absolute left-1/2 top-1/3 transform -translate-x-1/2 -translate-y-1/2 z-5"
      initial={{ scale: 0, rotate: -10 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 1.5, delay: 0.5, type: "spring" }}
    >
      <svg width="120" height="160" viewBox="0 0 120 160" className="drop-shadow-lg">
        {/* Tree Layers */}
        <motion.polygon
          points="60,20 40,60 80,60"
          fill="#16A34A"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        />
        <motion.polygon
          points="60,45 35,80 85,80"
          fill="#15803D"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
        />
        <motion.polygon
          points="60,65 30,100 90,100"
          fill="#16A34A"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        />
        <motion.polygon
          points="60,85 25,120 95,120"
          fill="#15803D"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        />
        
        {/* Tree Trunk */}
        <motion.rect
          x="52"
          y="120"
          width="16"
          height="25"
          fill="#92400E"
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={{ delay: 1.6, duration: 0.4 }}
        />
        
        {/* Star on top */}
        <motion.polygon
          points="60,10 63,20 73,20 65,26 68,36 60,30 52,36 55,26 47,20 57,20"
          fill="#F59E0B"
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 2, duration: 0.8, type: "spring" }}
        />
        
        {/* Christmas Lights */}
        {[
          { cx: 55, cy: 50, color: "#DC2626", delay: 2.2 },
          { cx: 65, cy: 55, color: "#F59E0B", delay: 2.4 },
          { cx: 45, cy: 70, color: "#FFFFFF", delay: 2.6 },
          { cx: 75, cy: 75, color: "#DC2626", delay: 2.8 },
          { cx: 40, cy: 90, color: "#F59E0B", delay: 3.0 },
          { cx: 80, cy: 95, color: "#FFFFFF", delay: 3.2 },
          { cx: 35, cy: 110, color: "#DC2626", delay: 3.4 },
          { cx: 85, cy: 115, color: "#F59E0B", delay: 3.6 },
        ].map((light, index) => (
          <motion.circle
            key={index}
            cx={light.cx}
            cy={light.cy}
            r="3"
            fill={light.color}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 1, 0.7, 1], 
              scale: [0, 1, 1.2, 1] 
            }}
            transition={{ 
              delay: light.delay, 
              duration: 0.5,
              repeat: Infinity,
              repeatDelay: 2
            }}
          />
        ))}
      </svg>
    </motion.div>
  );
};

export default ChristmasTree;