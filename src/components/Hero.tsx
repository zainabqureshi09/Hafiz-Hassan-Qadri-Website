'use client';

import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faUser, faStarAndCrescent } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1564121211894-e8957d2a4c53?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary-dark/90 to-black/80" />
      </div>

      {/* Animated Islamic Patterns */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        className="absolute top-20 left-10 text-8xl text-gold/5"
      >
        ۞
      </motion.div>
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-20 right-10 text-8xl text-gold/5"
      >
        ۞
      </motion.div>

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-gold/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gold uppercase tracking-[0.3em] text-sm md:text-base mb-4 font-medium"
          >
            Voice of
          </motion.p>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-4 leading-tight"
          >
            <span className="arabic-text gradient-text text-shadow-gold block mb-2">
              عشقِ رسول ﷺ
            </span>
            <span className="text-2xl md:text-3xl lg:text-4xl text-white/90">
              Love of Prophet Muhammad ﷺ
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Hafiz Hassan - A passionate Naat Khwaan dedicated to spreading the love of 
            Prophet Muhammad ﷺ through soulful recitations of Hamd, Naat, and Manqabat.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link href="/naats">
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="btn-glow px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-primary font-bold rounded-full text-lg shadow-lg shadow-gold/30 flex items-center gap-3 transition-all"
              >
                <FontAwesomeIcon icon={faPlay} />
                Listen Latest Naat
              </motion.button>
            </Link>
            <Link href="/about">
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-gold text-white font-bold rounded-full text-lg hover:bg-gold hover:text-primary transition-all flex items-center gap-3"
              >
                <FontAwesomeIcon icon={faUser} />
                Know More
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-gold/50 rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-3 bg-gold/70 rounded-full"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
