'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faYoutube,
  faFacebookF,
  faInstagram,
  faWhatsapp
} from '@fortawesome/free-brands-svg-icons';
import { faStarAndCrescent, faHeart, faEnvelope } from '@fortawesome/free-solid-svg-icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/naats', label: 'Naats' },
    { href: '/events', label: 'Events' },
    { href: '/contact', label: 'Contact' },
  ];

  const socialLinks = [
    { 
      href: 'https://www.youtube.com/@HafizHassan-q4i', 
      icon: faYoutube, 
      color: 'hover:bg-red-600 hover:text-white',
      label: 'YouTube'
    },
    { 
      href: '#', 
      icon: faFacebookF, 
      color: 'hover:bg-blue-600 hover:text-white',
      label: 'Facebook'
    },
    { 
      href: '#', 
      icon: faInstagram, 
      color: 'hover:bg-gradient-to-r hover:from-purple-600 hover:via-pink-600 hover:to-orange-500 hover:text-white',
      label: 'Instagram'
    },
    { 
      href: 'https://wa.me/920000000000', 
      icon: faWhatsapp, 
      color: 'hover:bg-green-500 hover:text-white',
      label: 'WhatsApp'
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white">
      {/* Islamic Pattern Overlay */}
      <div className="islamic-pattern opacity-10 absolute inset-0" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faStarAndCrescent} className="text-gold text-2xl" />
              <h3 className="text-xl font-bold">
                <span className="gradient-text">Hafiz</span> Hassan
              </h3>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Voice of <span className="arabic-text text-gold">عشقِ رسول</span> ﷺ
            </p>
            <p className="text-white/60 text-sm">
              Spreading love of Prophet Muhammad ﷺ through beautiful Naats and Hamds.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-gold font-semibold mb-4 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-gold"></span>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-gold transition-colors duration-300 inline-block hover:translate-x-1 transform"
                  >
                    → {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-gold font-semibold mb-4 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-gold"></span>
              Contact
            </h4>
            <ul className="space-y-3 text-white/70 text-sm">
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faEnvelope} className="text-gold" />
                contact@hafizhassan.com
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faWhatsapp} className="text-gold" />
                +92 000 0000000
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faStarAndCrescent} className="text-gold" />
                Pakistan
              </li>
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-gold font-semibold mb-4 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-gold"></span>
              Connect
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className={`w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white transition-all duration-300 ${social.color}`}
                  aria-label={social.label}
                >
                  <FontAwesomeIcon icon={social.icon} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-white/10 text-center"
        >
          <p className="text-white/60 text-sm flex items-center justify-center gap-2">
            © {currentYear} Hafiz Hassan. All rights reserved.
            <span className="text-gold">
              <FontAwesomeIcon icon={faHeart} className="text-xs" />
            </span>
            Designed with
            <span className="arabic-text text-gold text-lg">۞</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
