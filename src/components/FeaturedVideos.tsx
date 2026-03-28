'use client';

import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faYoutube } from '@fortawesome/free-brands-svg-icons';
import VideoCard from './VideoCard';
import Link from 'next/link';

const featuredVideos = [
  {
    videoId: 'dQw4w9WgXcQ', // Replace with actual video IDs from Hafiz Hassan's channel
    title: 'Naat-e-Rasool ﷺ - Beautiful Recitation',
    category: 'naat',
    views: '10K',
    duration: '04:32',
  },
  {
    videoId: 'dQw4w9WgXcQ',
    title: 'Hamd-e-Bari Ta\'ala - Soulful Praise',
    category: 'hamd',
    views: '8.5K',
    duration: '05:18',
  },
  {
    videoId: 'dQw4w9WgXcQ',
    title: 'Manqabat - Virtues of Sahaba',
    category: 'manqabat',
    views: '12K',
    duration: '03:45',
  },
  {
    videoId: 'dQw4w9WgXcQ',
    title: 'Ya Nabi Salam Alayka - Naat',
    category: 'naat',
    views: '25K',
    duration: '06:12',
  },
  {
    videoId: 'dQw4w9WgXcQ',
    title: 'Subhanallah - Hamd',
    category: 'hamd',
    views: '15K',
    duration: '04:55',
  },
  {
    videoId: 'dQw4w9WgXcQ',
    title: 'Mere Maula - Devotional',
    category: 'naat',
    views: '18K',
    duration: '05:30',
  },
];

export default function FeaturedVideos() {
  return (
    <section className="py-20 bg-cream islamic-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
            Featured Naats
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-2xl text-gold">۞</span>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Immerse yourself in the spiritual melodies dedicated to the Beloved Prophet ﷺ
          </p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredVideos.map((video) => (
            <VideoCard key={video.videoId} {...video} index={0} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="https://www.youtube.com/@HafizHassan-q4i"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="btn-glow px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-primary font-bold rounded-full text-lg shadow-lg shadow-gold/30 flex items-center gap-3 mx-auto transition-all"
            >
              <FontAwesomeIcon icon={faYoutube} className="text-red-600" />
              View All on YouTube
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
