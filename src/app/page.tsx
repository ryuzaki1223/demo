
"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { CKFighterLogo } from '@/components/icons/CKFighterLogo';

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/instructions');
    }, 2500); // Display splash for 2.5 seconds

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background select-none">
      <AnimatePresence>
        <motion.div
          key="splash"
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8, transition: { duration: 0.5 } }}
          className="absolute z-20 flex items-center justify-center w-full h-full"
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <CKFighterLogo />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
