import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface RPGDialogProps {
  text: string;
  speaker?: string;
  onComplete?: () => void;
  className?: string;
}

export const RPGDialog: React.FC<RPGDialogProps> = ({ text, speaker, onComplete, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative bg-blue-900 border-4 border-white rounded-lg p-6 shadow-[0_0_0_2px_rgba(0,0,0,1)] max-w-2xl mx-auto w-full ${className}`}
      onClick={onComplete}
    >
      {speaker && (
        <div className="absolute -top-4 left-4 bg-white text-blue-900 px-4 py-1 font-bold rounded border-2 border-blue-900">
          {speaker}
        </div>
      )}
      <div className="text-white text-xl font-medium leading-relaxed font-sans">
        {text}
      </div>
      <div className="absolute bottom-2 right-2 animate-bounce">
        <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[15px] border-t-white" />
      </div>
    </motion.div>
  );
};
