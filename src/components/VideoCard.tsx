'use client';

import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faClock } from '@fortawesome/free-solid-svg-icons';

interface VideoCardProps {
  videoId: string;
  title: string;
  category: string;
  views?: string;
  duration?: string;
  index?: number;
}

export default function VideoCard({ 
  videoId, 
  title, 
  category, 
  views, 
  duration,
  index = 0 
}: VideoCardProps) {
  const categoryColors: Record<string, string> = {
    naat: 'from-gold to-gold-light',
    hamd: 'from-emerald-500 to-green-400',
    manqabat: 'from-amber-600 to-orange-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -10 }}
      className="video-card-hover bg-white rounded-2xl overflow-hidden shadow-xl"
    >
      {/* Video Thumbnail */}
      <div className="relative aspect-video bg-primary-dark overflow-hidden group">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          className="absolute inset-0 w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Play Button Overlay */}
        <motion.div
          initial={{ scale: 0 }}
          whileHover={{ scale: 1 }}
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <div className="w-16 h-16 rounded-full bg-gold/90 flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-primary ml-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Video Info */}
      <div className="p-5">
        {/* Category Badge */}
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${categoryColors[category] || categoryColors.naat} mb-3`}>
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </span>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 leading-snug">
          {title}
        </h3>

        {/* Meta Info */}
        <div className="flex items-center gap-4 text-sm text-gray-500">
          {views && (
            <span className="flex items-center gap-1">
              <FontAwesomeIcon icon={faEye} className="text-gold" />
              {views}
            </span>
          )}
          {duration && (
            <span className="flex items-center gap-1">
              <FontAwesomeIcon icon={faClock} className="text-gold" />
              {duration}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
