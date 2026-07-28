import React from 'react';
import { useApp } from '../context/AppContext';
import { Palmtree, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const NotificationToast: React.FC = () => {
  const { toastMessage } = useApp();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:max-w-md z-50 bg-emerald-900 text-emerald-50 px-5 py-4 rounded-2xl shadow-2xl border border-emerald-500/30 flex items-center gap-3 backdrop-blur-md"
        >
          <div className="bg-amber-400 text-emerald-950 p-2 rounded-xl flex-shrink-0 shadow-md">
            <Palmtree className="w-5 h-5" />
          </div>
          <p className="text-sm font-medium leading-snug flex-1">{toastMessage}</p>
          <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
