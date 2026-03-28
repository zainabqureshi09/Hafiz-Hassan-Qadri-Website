'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMapMarkerAlt,
  faClock,
  faCalendarAlt,
  faTicketAlt,
  faStarAndCrescent,
  faMosque,
  faUsers,
  faHeart,
  faCity,
  faBuilding,
  faLandmark,
  faGlobe,
  faEnvelope
} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import Link from 'next/link';

const upcomingEvents = [
  {
    day: '15',
    month: 'April 2026',
    title: 'Eid Milad-un-Nabi ﷺ Celebration',
    location: 'Grand Mosque, Lahore',
    time: '7:00 PM - 10:00 PM',
    description: 'Join us for a blessed evening of Naats and spiritual reflections on the life of Prophet Muhammad ﷺ.',
  },
  {
    day: '22',
    month: 'April 2026',
    title: 'Mehfil-e-Naat Karachi',
    location: 'Community Center, Karachi',
    time: '8:00 PM - 11:00 PM',
    description: 'An evening dedicated to the love of Prophet Muhammad ﷺ with soulful Naat recitations.',
  },
  {
    day: '05',
    month: 'May 2026',
    title: 'Islamic Conference Islamabad',
    location: 'Convention Center, Islamabad',
    time: '9:00 AM - 5:00 PM',
    description: 'Full-day Islamic conference featuring Naat recitations, lectures, and spiritual sessions.',
  },
];

const locations = [
  { icon: faCity, name: 'Lahore', description: 'Regular performances' },
  { icon: faBuilding, name: 'Karachi', description: 'Regular performances' },
  { icon: faLandmark, name: 'Islamabad', description: 'Regular performances' },
  { icon: faGlobe, name: 'International', description: 'Available for travel' },
];

export default function EventsPage() {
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
            Events & <span className="gradient-text">Mehfil</span>
          </h1>
          <p className="text-white/80 text-xl max-w-2xl mx-auto">
            Join us at upcoming spiritual gatherings and Mehfil-e-Naat events
          </p>
        </motion.div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
              Upcoming Events
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-2xl text-gold">۞</span>
            </div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Mark your calendar for these blessed gatherings
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl group"
              >
                {/* Date Header */}
                <div className="bg-gradient-to-r from-gold to-gold-light text-primary p-6 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                  >
                    <span className="text-5xl font-bold block">{event.day}</span>
                    <span className="text-sm font-semibold uppercase tracking-wider">{event.month}</span>
                  </motion.div>
                </div>

                {/* Event Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary mb-4 group-hover:text-gold transition-colors">
                    {event.title}
                  </h3>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-3 text-gray-600">
                      <FontAwesomeIcon icon={faMapMarkerAlt} className="text-gold" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600">
                      <FontAwesomeIcon icon={faClock} className="text-gold" />
                      <span className="text-sm">{event.time}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-6">
                    {event.description}
                  </p>

                  <Link href="/contact">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-shadow"
                    >
                      <FontAwesomeIcon icon={faTicketAlt} />
                      Register Now
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events Gallery */}
      <section className="py-20 bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gold mb-4">
              Past Events
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-2xl text-white/50">۞</span>
            </div>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Memorable moments from previous gatherings
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: faMosque, title: 'Annual Mehfil-e-Naat', location: 'Lahore • December 2025' },
              { icon: faUsers, title: 'National Islamic Conference', location: 'Islamabad • October 2025' },
              { icon: faHeart, title: 'Eid Milad-un-Nabi ﷺ', location: 'Karachi • September 2025' },
            ].map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20"
              >
                <div className="aspect-square flex items-center justify-center bg-gradient-to-br from-gold/20 to-primary/20">
                  <FontAwesomeIcon icon={event.icon} className="text-7xl text-gold/50" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gold mb-2">{event.title}</h3>
                  <p className="text-white/60 text-sm">{event.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-2xl p-12 border-2 border-gold/30"
          >
            <div className="text-center mb-8">
              <FontAwesomeIcon icon={faCalendarAlt} className="text-5xl text-gold mb-4" />
              <h2 className="text-3xl font-heading font-bold text-primary mb-4">
                Book for Your Event
              </h2>
              <p className="text-gray-600">
                Hafiz Hassan is available for Mehfil-e-Naat, Islamic conferences, weddings, 
                and other spiritual gatherings.
              </p>
            </div>

            {/* Booking Steps */}
            <div className="space-y-6 mb-8">
              {[
                { step: 1, title: 'Contact Us', description: 'Reach out via contact form or WhatsApp' },
                { step: 2, title: 'Discuss Details', description: 'Share event date, location, and requirements' },
                { step: 3, title: 'Confirmation', description: 'Receive booking confirmation and details' },
              ].map((item) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-light text-primary font-bold flex items-center justify-center flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="flex-1">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-gold to-gold-light text-primary font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg"
                >
                  <FontAwesomeIcon icon={faEnvelope} />
                  Book Now
                </motion.button>
              </Link>
              <Link href="https://wa.me/920000000000" target="_blank" className="flex-1">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-green-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg hover:bg-green-600 transition-colors"
                >
                  <FontAwesomeIcon icon={faWhatsapp} />
                  WhatsApp Inquiry
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary-dark to-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gold mb-4">
              Event Locations
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-2xl text-white/50">۞</span>
            </div>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              We perform across Pakistan and internationally
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {locations.map((loc, index) => (
              <motion.div
                key={loc.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20 hover:border-gold/50 transition-all"
              >
                <FontAwesomeIcon icon={loc.icon} className="text-4xl text-gold mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{loc.name}</h3>
                <p className="text-white/60 text-sm">{loc.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
