'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VideoCard from '@/components/VideoCard';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faDownload, faMusic } from '@fortawesome/free-solid-svg-icons';
import { faYoutube } from '@fortawesome/free-brands-svg-icons';

const allVideos = [
  { videoId: 'dQw4w9WgXcQ', title: 'Naat-e-Rasool ﷺ - Beautiful Recitation', category: 'naat', views: '10K', duration: '04:32' },
  { videoId: 'dQw4w9WgXcQ', title: 'Hamd-e-Bari Ta\'ala - Soulful Praise', category: 'hamd', views: '8.5K', duration: '05:18' },
  { videoId: 'dQw4w9WgXcQ', title: 'Manqabat - Virtues of Sahaba', category: 'manqabat', views: '12K', duration: '03:45' },
  { videoId: 'dQw4w9WgXcQ', title: 'Ya Nabi Salam Alayka - Naat', category: 'naat', views: '25K', duration: '06:12' },
  { videoId: 'dQw4w9WgXcQ', title: 'Subhanallah - Hamd', category: 'hamd', views: '15K', duration: '04:55' },
  { videoId: 'dQw4w9WgXcQ', title: 'Mere Maula - Devotional', category: 'naat', views: '18K', duration: '05:30' },
  { videoId: 'dQw4w9WgXcQ', title: 'Tajdar-e-Haram - Naat', category: 'naat', views: '30K', duration: '07:15' },
  { videoId: 'dQw4w9WgXcQ', title: 'Alhamdulillah - Hamd', category: 'hamd', views: '20K', duration: '05:45' },
  { videoId: 'dQw4w9WgXcQ', title: 'Ya Ali Madad - Manqabat', category: 'manqabat', views: '14K', duration: '04:20' },
];

const audioTracks = [
  { title: 'Naat-e-Rasool ﷺ (Sample)', duration: '04:32' },
  { title: 'Hamd-e-Bari Ta\'ala (Sample)', duration: '05:18' },
  { title: 'Manqabat (Sample)', duration: '03:45' },
];

export default function NaatsPage() {
  const [filter, setFilter] = useState('all');

  const filteredVideos = filter === 'all' 
    ? allVideos 
    : allVideos.filter(v => v.category === filter);

  const filterButtons = [
    { id: 'all', label: 'All' },
    { id: 'naat', label: 'Naat' },
    { id: 'hamd', label: 'Hamd' },
    { id: 'manqabat', label: 'Manqabat' },
  ];

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      {/* Page Header */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1519817650390-64a93db51149?w=1920&q=80')`,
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
            Naats & <span className="gradient-text">Media</span>
          </h1>
          <p className="text-white/80 text-xl max-w-2xl mx-auto">
            Immerse yourself in spiritual melodies dedicated to the Beloved Prophet ﷺ
          </p>
        </motion.div>
      </section>

      {/* Filter Tabs */}
      <section className="py-12 bg-white shadow-md sticky top-[70px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {filterButtons.map((btn) => (
              <motion.button
                key={btn.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(btn.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  filter === btn.id
                    ? 'bg-gradient-to-r from-gold to-gold-light text-primary shadow-lg shadow-gold/30'
                    : 'bg-primary text-white hover:bg-primary-light'
                }`}
              >
                {btn.label}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Video Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredVideos.map((video) => (
                <VideoCard key={video.videoId} {...video} index={0} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredVideos.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <FontAwesomeIcon icon={faMusic} className="text-6xl text-gold/30 mb-4" />
              <p className="text-gray-500 text-lg">No videos found in this category</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Audio Section */}
      <section className="py-20 bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gold mb-4">
              Audio Collection
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-2xl text-white/50">۞</span>
            </div>
            <p className="text-white/70 text-lg">
              Download and listen to Naats offline
            </p>
          </motion.div>

          <div className="space-y-4">
            {audioTracks.map((track, index) => (
              <motion.div
                key={track.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4 hover:bg-white/20 transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-primary flex-shrink-0">
                  <FontAwesomeIcon icon={faMusic} className="text-xl" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-white">{track.title}</h4>
                  <p className="text-sm text-white/60">{track.duration}</p>
                </div>
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-full bg-gold text-primary flex items-center justify-center hover:bg-gold-light transition-colors"
                  >
                    <FontAwesomeIcon icon={faPlay} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <FontAwesomeIcon icon={faDownload} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-white/60 mt-8">
            <FontAwesomeIcon icon={faYoutube} className="text-gold mr-2" />
            More audio downloads coming soon. Visit our{' '}
            <a href="https://www.youtube.com/@HafizHassan-q4i" target="_blank" className="text-gold hover:underline">
              YouTube Channel
            </a>{' '}
            for latest content.
          </p>
        </div>
      </section>

      {/* YouTube Playlist */}
      <section className="py-20 bg-cream islamic-pattern">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
              YouTube Playlist
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-2xl text-gold">۞</span>
            </div>
            <p className="text-gray-600 text-lg">
              Watch the complete collection on YouTube
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl"
          >
            <iframe
              src="https://www.youtube.com/embed/videoseries?list=UUq4iH7xvT6L9xJz8K5g9XhA"
              title="Hafiz Hassan YouTube Playlist"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </motion.div>

          <div className="text-center mt-8">
            <a href="https://www.youtube.com/@HafizHassan-q4i" target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold rounded-full shadow-lg flex items-center gap-3 mx-auto"
              >
                <FontAwesomeIcon icon={faYoutube} className="text-2xl" />
                Visit YouTube Channel
              </motion.button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
