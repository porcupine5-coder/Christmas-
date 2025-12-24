import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';

const LetterModal = ({ isOpen, onClose, config }) => {
  const [letterContent, setLetterContent] = useState('');
  const [showLetter, setShowLetter] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      loadLetter();
    } else {
      setShowLetter(false);
    }
  }, [isOpen]);

  const loadLetter = async () => {
    setLoading(true);
    try {
      // Fetch the letter content from the text file
      const response = await fetch('/text.txt');
      const content = await response.text();
      
      setLetterContent(content);
      setLoading(false);
      
      // Delay showing the letter for envelope animation
      setTimeout(() => setShowLetter(true), 1500);
    } catch (error) {
      console.error('Error loading letter:', error);
      // Fallback content if file can't be loaded
      const fallbackContent = `Hey, so MERRYYY CHRISTMASS can't believe this year is gonna end so soon , honestly i miss the good days of us in school yk just you and me mostly . Soon we will be officially together for nearly 4 years and these 4 years have been the best 4 years of my life because of you shreeya . You are just so amazing and beautiful and such a wonderful person that you deserve the world and more than i can ever give you , i know a lot off bad stuff has happended this year between us i have hurted you more than ever and the tension bettweon the friends and family it has been a hard for you but you stood up strong and i look up to for that shreeya . This Christmas i wnat you to make a wish for yourself which i hope will be fulfilled soon enough but me this year i wish for you to have the most beautiful years ahead with joy and love and care with or without me shreeya . I haven't done enough but i will let you know that i have been with you for 4 years and i will be for the next 40 as well anytime you need me , anywhere , no matter the situation or the place i will be there for you as a place where you can be come and rest ,your place of peace till the very end so please don't be afraid to share me things and to come back to me whenever you wnat to shreeya . I love you and i forever will even if we don't date , for me you will always be my perfect percious girl shreeya . MEERYY CHRISTMASSS AGAINNN`;
      setLetterContent(fallbackContent);
      setLoading(false);
      setTimeout(() => setShowLetter(true), 1500);
    }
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
          className="relative max-w-4xl max-h-[90vh] overflow-hidden"
          initial={{ scale: 0.5, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.5, opacity: 0, y: 50 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
        >
          {!showLetter ? (
            // Envelope Animation
            <motion.div
              className="relative w-96 h-64"
              initial={{ rotateY: -15 }}
              animate={{ rotateY: 0 }}
              transition={{ duration: 1 }}
            >
              {/* Envelope Back */}
              <div className="absolute inset-0 bg-gradient-to-br from-christmas-cream to-yellow-100 rounded-lg shadow-2xl border-2 border-christmas-gold">
                {/* Envelope Flap */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-christmas-red to-red-700 origin-top"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                  initial={{ rotateX: 0 }}
                  animate={{ rotateX: -180 }}
                  transition={{ delay: 0.5, duration: 1, ease: "easeInOut" }}
                />
                
                {/* Wax Seal */}
                <motion.div
                  className="absolute top-16 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-christmas-red rounded-full border-4 border-christmas-gold flex items-center justify-center"
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ delay: 1, duration: 0.5 }}
                >
                  <Heart size={20} className="text-christmas-gold" />
                </motion.div>
              </div>

              {/* "Opening..." text */}
              <motion.div
                className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-christmas-cream text-lg font-handwriting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                Opening your letter...
              </motion.div>
            </motion.div>
          ) : (
            // Letter Content
            <motion.div
              className="bg-white rounded-2xl shadow-2xl max-w-4xl max-h-[90vh] overflow-hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-christmas-red to-red-700 text-white p-4 flex justify-between items-center">
                <h2 className="text-2xl font-serif font-bold flex items-center">
                  <Heart className="mr-2" size={24} />
                  A Letter for You
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Letter Content */}
              <div className="letter-paper p-8 max-h-96 overflow-y-auto">
                {loading ? (
                  <div className="flex items-center justify-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-christmas-red"></div>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                  >
                    <div className="text-center mb-6">
                      <motion.div
                        className="text-3xl font-handwriting text-christmas-red mb-2"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5, type: "spring" }}
                      >
                        My Dearest Shreeya,
                      </motion.div>
                      <div className="w-24 h-0.5 bg-christmas-gold mx-auto"></div>
                    </div>
                    
                    <motion.p
                      className="text-gray-800 leading-relaxed font-handwriting text-lg whitespace-pre-wrap"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8, duration: 2 }}
                    >
                      {letterContent}
                    </motion.p>
                    
                    <motion.div
                      className="text-right mt-8 font-handwriting text-xl text-christmas-red"
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 2.5 }}
                    >
                      With all my love,
                      <br />
                      <span className="text-2xl">💕</span>
                    </motion.div>
                  </motion.div>
                )}
              </div>

              {/* Decorative Border */}
              <div className="h-4 bg-gradient-to-r from-christmas-gold via-christmas-red to-christmas-gold"></div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LetterModal;