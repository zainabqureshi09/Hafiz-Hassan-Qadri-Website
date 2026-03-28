'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faQuran,
  faMicrophoneAlt,
  faUsers,
  faHeart,
  faStarAndCrescent,
  faBookOpen,
  faGlobe,
  faPlay
} from '@fortawesome/free-solid-svg-icons';
import { faYoutube } from '@fortawesome/free-brands-svg-icons';
import Link from 'next/link';

export default function AboutPage() {
  const journeySteps = [
    { 
      icon: faQuran, 
      title: 'Quran Memorization', 
      description: 'Completed Hifz of the Holy Quran, mastering the art of Tajweed',
      color: 'from-emerald-500 to-green-400'
    },
    { 
      icon: faMicrophoneAlt, 
      title: 'Naat Journey Begins', 
      description: 'Started reciting Naats with pure intention of spreading love',
      color: 'from-gold to-amber-400'
    },
    { 
      icon: faYoutube, 
      title: 'YouTube Channel', 
      description: 'Reached global audience through digital platform',
      color: 'from-red-500 to-red-400'
    },
    { 
      icon: faUsers, 
      title: 'Live Mehfil-e-Naat', 
      description: 'Performing at spiritual gatherings worldwide',
      color: 'from-purple-500 to-pink-400'
    },
  ];

  const achievements = [
    { icon: faBookOpen, title: 'Hafiz-e-Quran', description: 'Completed memorization of the Holy Quran with Tajweed' },
    { icon: faYoutube, title: 'YouTube Presence', description: 'Sharing Naats with a growing global audience' },
    { icon: faGlobe, title: 'Global Reach', description: 'Connecting with listeners worldwide' },
  ];

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      {/* Page Header */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1542617343-1a878f7e8063?w=1920&q=80')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary-dark/90 to-black/80" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4"
        >
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="text-6xl text-gold/30 block mb-4"
          >
            ۞
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-4">
            About <span className="gradient-text">Hafiz Hassan</span>
          </h1>
          <p className="text-white/80 text-xl max-w-2xl mx-auto">
            The journey of a soul devoted to the Prophet ﷺ
          </p>
        </motion.div>
      </section>

      {/* Biography Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-2 lg:order-1"
            >
              <div 
                className="aspect-[4/5] rounded-3xl bg-cover bg-center shadow-2xl"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1584634731831-ee7c576396fc?w=800&q=80')`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-primary/40 rounded-3xl" />
              </div>
              <div className="absolute -top-6 -left-6 w-full h-full border-4 border-gold rounded-3xl -z-10"
                   style={{ borderColor: '#d4af37' }} />
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-gold to-gold-light rounded-2xl flex items-center justify-center shadow-xl -z-10"
              >
                <FontAwesomeIcon icon={faStarAndCrescent} className="text-5xl text-primary" />
              </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 order-1 lg:order-2"
            >
              <div>
                <span className="text-gold font-semibold text-lg">A Voice Blessed with Love</span>
                <h2 className="text-4xl font-heading font-bold text-primary mt-2 mb-6">
                  Love for the Prophet ﷺ
                </h2>
              </div>
              
              <p className="text-gray-600 text-lg leading-relaxed">
                Hafiz Hassan is a devoted Hafiz-e-Quran and passionate Naat Khwaan whose melodious 
                voice has touched countless hearts across the globe. His journey began at a young 
                age when he memorized the Holy Quran, laying the foundation for a life dedicated 
                to Islamic devotional music.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                With a deep spiritual connection and unwavering love for Prophet Muhammad ﷺ, 
                Hafiz Hassan embarked on his journey as a Naat Khwaan. His soulful recitations 
                are not just performances, but heartfelt expressions of devotion that bring 
                listeners closer to the Divine.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Today, through his YouTube channel and live performances at Mehfil-e-Naat events, 
                he continues to spread the message of love, peace, and devotion to the Prophet ﷺ, 
                reaching audiences worldwide with his enchanting voice.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                {[
                  { icon: faQuran, label: 'Hafiz-e-Quran' },
                  { icon: faMicrophoneAlt, label: 'Soulful Voice' },
                  { icon: faHeart, label: 'Love for Prophet ﷺ' },
                  { icon: faGlobe, label: 'Global Reach' },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-md border-l-4 border-gold"
                  >
                    <FontAwesomeIcon icon={item.icon} className="text-2xl text-gold" />
                    <span className="font-semibold text-gray-800">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-20 bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gold mb-4">
              My Journey
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-2xl text-white/50">۞</span>
            </div>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              From Quran memorization to becoming a Naat Khwaan
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {journeySteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center h-full border border-white/20 hover:border-gold/50 transition-all">
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <FontAwesomeIcon icon={step.icon} className="text-3xl text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gold mb-3">{step.title}</h3>
                  <p className="text-white/70">{step.description}</p>
                </div>
                {index < journeySteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gold/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-2xl p-12 border-2 border-gold/30"
          >
            <FontAwesomeIcon icon={faHeart} className="text-5xl text-gold mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
              My Mission
            </h2>
            <blockquote className="text-xl text-gray-600 leading-relaxed italic mb-8">
              "My mission is simple yet profound: to spread the love of Prophet Muhammad ﷺ 
              through the beautiful art of Naat Khwani. Every recitation is an effort to 
              bring hearts closer to Allah and His Messenger, to inspire peace and spirituality, 
              and to keep the tradition of Islamic devotional music alive for future generations."
            </blockquote>
            <div className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-primary-dark rounded-xl border border-gold">
              <p className="text-white font-semibold flex items-center gap-2">
                <FontAwesomeIcon icon={faStarAndCrescent} className="text-gold" />
                Love for Prophet ﷺ is the essence of faith
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Islamic Quote */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary-dark to-black relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern opacity-10" />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto px-4 text-center"
        >
          <p className="text-2xl md:text-3xl text-white italic leading-relaxed mb-6">
            <span className="arabic-text text-gold block text-5xl mb-4">
              اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ
            </span>
            "O Allah, send blessings upon Muhammad and upon the family of Muhammad."
          </p>
          <p className="text-gold text-lg">— Durood Shareef</p>
        </motion.div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-cream islamic-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
              Achievements
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-2xl text-gold">۞</span>
            </div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Milestones in the journey of devotion
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-8 text-center shadow-xl"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
                  <FontAwesomeIcon icon={achievement.icon} className="text-3xl text-primary" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-gold to-gold-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-heading font-bold text-primary mb-6">
              Listen to Latest Naats
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/naats">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-primary text-white font-bold rounded-full shadow-lg flex items-center gap-2"
                >
                  <FontAwesomeIcon icon={faPlay} />
                  Browse Naats
                </motion.button>
              </Link>
              <Link href="https://www.youtube.com/@HafizHassan-q4i" target="_blank">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-primary font-bold rounded-full shadow-lg flex items-center gap-2"
                >
                  <FontAwesomeIcon icon={faYoutube} className="text-red-600" />
                  YouTube Channel
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
