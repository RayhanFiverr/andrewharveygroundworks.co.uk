'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export function BrandLogoLoader() {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center w-36 h-36 sm:w-40 sm:h-40">
        {/* Outer rotating crimson/gold ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-[3px] border-[#052334]/10 border-t-[#DF2626] border-r-[#F1B129]"
        />
        {/* Inner counter-rotating ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-2.5 rounded-full border-2 border-transparent border-b-[#052334]/30 border-l-[#2B5672]/40"
        />
        {/* Transparent logo container with gentle pulse (no background or border) */}
        <motion.div
          animate={{ scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32 p-2"
        >
          <Image
            src="/images/andrew-harvey-logo.png"
            alt="Andrew Harvey Groundworks"
            width={193}
            height={85}
            className="w-full h-auto object-contain"
            priority
          />
        </motion.div>
      </div>

      {/* Animated loading bar */}
      <div className="mt-5 w-36 h-1 bg-[#052334]/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1/2 h-full bg-gradient-to-r from-[#DF2626] via-[#F1B129] to-[#DF2626] rounded-full"
        />
      </div>
    </div>
  );
}

export default function InitialLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let minElapsed = false;
    let pageLoaded = document.readyState === 'complete';

    const tryHide = () => {
      if (minElapsed && pageLoaded) {
        setVisible(false);
      }
    };

    const minTimer = setTimeout(() => {
      minElapsed = true;
      tryHide();
    }, 600);

    const onLoad = () => {
      pageLoaded = true;
      tryHide();
    };

    if (!pageLoaded) {
      window.addEventListener('load', onLoad, { once: true });
    }

    // Safety fallback so loader always dismisses even if a third-party resource stalls
    const maxTimer = setTimeout(() => {
      setVisible(false);
    }, 1500);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="initial-global-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] bg-[#F7F8FA] flex items-center justify-center"
          aria-live="polite"
          aria-label="Loading Andrew Harvey Groundworks"
        >
          <BrandLogoLoader />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
