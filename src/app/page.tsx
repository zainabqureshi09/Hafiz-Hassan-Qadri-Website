'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedVideos from '@/components/FeaturedVideos';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faQuran, 
  faMicrophoneAlt, 
  faHeart, 
  faGlobe,
  faKaaba,
  faMosque,
  faUsers 
} from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';

export default function Home() {
  const features = [
    { icon: faQuran, title: 'Hafiz-e-Quran', description: 'Completed memorization of the Holy Quran' },
    { icon: faMicrophoneAlt, title: 'Soulful Voice', description: 'Blessed with a melodious voice' },
    { icon: faHeart, title: 'Love for Prophet ﷺ', description: 'Deep devotion and spiritual connection' },
    { icon: faGlobe, title: 'Global Reach', description: 'Touching hearts worldwide' },
  ];

  const categories = [
    { 
      icon: faKaaba, 
      title: 'Hamd', 
      description: 'Praises of Allah Almighty',
      gradient: 'from-emerald-600 to-green-500'
    },
    { 
      icon: faMosque, 
      title: 'Naat', 
      description: 'Praises of Prophet Muhammad ﷺ',
      gradient: 'from-gold to-amber-500'
    },
    { 
      icon: faUsers, 
      title: 'Manqabat', 
      description: 'Virtues of Sahaba & Awliya',
      gradient: 'from-orange-600 to-red-500'
    },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />

      {/* Featured Videos */}
      <FeaturedVideos />

      {/* Islamic Quote Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary-dark to-black relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern opacity-10" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto px-4 text-center"
        >
          <p className="text-3xl md:text-4xl text-white italic leading-relaxed mb-6">
            <span className="arabic-text text-gold block text-5xl mb-4">
              مَنْ أَحَبَّنِي فَقَدْ أَحَبَّ اللَّهَ
            </span>
            "Whoever loves me, indeed loves Allah."
          </p>
          <p className="text-gold text-lg">— Prophet Muhammad ﷺ</p>
        </motion.div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gold mb-4">
              About Hafiz Hassan
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-2xl text-white/50">۞</span>
            </div>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              The journey of a soul devoted to the Prophet ﷺ
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div 
                className="aspect-square rounded-3xl bg-cover bg-center shadow-2xl"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1584634731831-ee7c576396fc?w=800&q=80')`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-primary/40 rounded-3xl" />
              </div>
              {/* Decorative Border */}
              <div className="absolute -top-6 -left-6 w-full h-full border-2 border-gold/50 rounded-3xl -z-10" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-heading font-bold text-gold">
                Hafiz-e-Quran & Naat Khwaan
              </h3>
              <p className="text-white/80 leading-relaxed">
                With a heart full of love for the Prophet Muhammad ﷺ and a voice blessed with 
                melodious tones, Hafiz Hassan has dedicated his life to spreading the message 
                of Islam through beautiful recitations.
              </p>
              <p className="text-white/80 leading-relaxed">
                His journey began with memorizing the Holy Quran, and his passion for expressing 
                love for the Prophet ﷺ led him to become a renowned Naat Khwaan, touching hearts 
                across the globe.
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 p-4 bg-white/10 rounded-xl backdrop-blur-sm"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-primary flex-shrink-0">
                      <FontAwesomeIcon icon={feature.icon} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{feature.title}</h4>
                      <p className="text-xs text-white/60">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-8 px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-primary font-bold rounded-full shadow-lg shadow-gold/30 flex items-center gap-2"
                >
                  Read Full Story
                  <FontAwesomeIcon icon={faHeart} className="text-red-500" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-cream islamic-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
              Naat Categories
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-2xl text-gold">۞</span>
            </div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Explore different types of Islamic devotional content
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-xl"
              >
                <div className={`h-48 bg-gradient-to-br ${category.gradient} flex items-center justify-center`}>
                  <FontAwesomeIcon 
                    icon={category.icon} 
                    className="text-7xl text-white/90 group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-2xl font-heading font-bold text-primary mb-2">
                    {category.title}
                  </h3>
                  <p className="text-gray-600">{category.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gold via-gold-light to-amber-400 relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern opacity-20" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Book Hafiz Hassan for Your Event
          </h2>
          <p className="text-primary/80 text-xl mb-8 max-w-2xl mx-auto">
            Available for Mehfil-e-Naat, Islamic conferences, weddings, and spiritual gatherings
          </p>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-primary text-white font-bold rounded-full text-lg shadow-2xl flex items-center gap-3 mx-auto"
            >
              <FontAwesomeIcon icon={faHeart} />
              Contact for Booking
            </motion.button>
          </Link>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
