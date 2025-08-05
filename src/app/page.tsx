"use client";

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { CKGamingLogo } from '@/components/icons/CKGamingLogo';
import { Button } from '@/components/ui/button';

export default function SplashPage() {

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background select-none overflow-hidden">
      <AnimatePresence>
        <motion.div
          key="splash"
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8, transition: { duration: 0.5 } }}
          className="flex flex-col items-center justify-center"
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <CKGamingLogo />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 1, duration: 0.8 } }}
          >
            <Link href="/instructions" passHref className="mt-8">
              <Button size="lg" variant="default" className="text-xl font-bold px-12 py-8 rounded-full shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-shadow">
                GO!
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
