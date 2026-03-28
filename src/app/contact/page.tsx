'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEnvelope, 
  faPhone, 
  faMapMarkerAlt, 
  faClock,
  faPaperPlane,
  faUser,
  faCommentAlt,
  faTag,
  faShieldAlt,
  faQuestionCircle,
  faCheckCircle,
  faTimesCircle
} from '@fortawesome/free-solid-svg-icons';
import { 
  faYoutube, 
  faFacebookF, 
  faInstagram, 
  faWhatsapp 
} from '@fortawesome/free-brands-svg-icons';

const faqs = [
  {
    question: 'How far in advance should I book?',
    answer: 'We recommend booking at least 2-4 weeks in advance to ensure availability, especially for weekend events and during Islamic months like Rabi-ul-Awwal.',
  },
  {
    question: 'Does Hafiz Hassan travel for events?',
    answer: 'Yes, Hafiz Hassan is available for events across Pakistan and internationally. Travel arrangements will be discussed during the booking process.',
  },
  {
    question: 'What types of events do you perform at?',
    answer: 'We perform at Mehfil-e-Naat, Islamic conferences, Eid Milad-un-Nabi celebrations, weddings, Quran Khwanis, and other spiritual gatherings.',
  },
  {
    question: 'Can I request specific Naats?',
    answer: 'Yes, you can discuss your preferences and requests during the booking process. We\'ll do our best to accommodate your requests while maintaining the spiritual essence of the event.',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Form submitted:', formData);
    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    
    setTimeout(() => setSubmitStatus('idle'), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <WhatsAppButton />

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
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p className="text-white/80 text-xl max-w-2xl mx-auto">
            Get in touch for bookings, inquiries, and collaborations
          </p>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-heading font-bold text-primary mb-4">
                  Let's Connect
                </h2>
                <p className="text-gray-600 text-lg">
                  Whether you want to book Hafiz Hassan for an event, collaborate on a project, 
                  or simply share your feedback, we'd love to hear from you.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                {[
                  { icon: faEnvelope, label: 'Email', value: 'contact@hafizhassan.com' },
                  { icon: faWhatsapp, label: 'WhatsApp', value: '+92 000 0000000' },
                  { icon: faMapMarkerAlt, label: 'Location', value: 'Pakistan' },
                  { icon: faClock, label: 'Response Time', value: 'Within 24-48 hours' },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-primary flex-shrink-0">
                      <FontAwesomeIcon icon={item.icon} className="text-xl" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{item.label}</p>
                      <p className="text-gray-600">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  {[
                    { icon: faYoutube, href: 'https://www.youtube.com/@HafizHassan-q4i', color: 'hover:bg-red-600', label: 'YouTube' },
                    { icon: faFacebookF, href: '#', color: 'hover:bg-blue-600', label: 'Facebook' },
                    { icon: faInstagram, href: '#', color: 'hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600', label: 'Instagram' },
                    { icon: faWhatsapp, href: 'https://wa.me/920000000000', color: 'hover:bg-green-500', label: 'WhatsApp' },
                  ].map((social, index) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.1, y: -3 }}
                      className={`w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center transition-all ${social.color}`}
                    >
                      <FontAwesomeIcon icon={social.icon} />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Quick Contact Buttons */}
              <div className="space-y-4 pt-4">
                <a href="https://wa.me/920000000000" target="_blank" rel="noopener noreferrer">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-green-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-green-600 transition-colors"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
                    Chat on WhatsApp
                  </motion.button>
                </a>
                <a href="https://www.youtube.com/@HafizHassan-q4i" target="_blank" rel="noopener noreferrer">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-red-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-red-700 transition-colors"
                  >
                    <FontAwesomeIcon icon={faYoutube} className="text-xl" />
                    Visit YouTube Channel
                  </motion.button>
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-10">
                <h3 className="text-2xl font-heading font-bold text-primary mb-6 text-center flex items-center justify-center gap-2">
                  <FontAwesomeIcon icon={faPaperPlane} className="text-gold" />
                  Send a Message
                </h3>

                {/* Success/Error Messages */}
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-green-100 border border-green-500 text-green-700 rounded-xl flex items-center gap-2"
                  >
                    <FontAwesomeIcon icon={faCheckCircle} />
                    Message sent successfully! We will get back to you soon.
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      <FontAwesomeIcon icon={faUser} className="text-gold mr-2" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all outline-none"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      <FontAwesomeIcon icon={faEnvelope} className="text-gold mr-2" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all outline-none"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      <FontAwesomeIcon icon={faPhone} className="text-gold mr-2" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+92 000 0000000"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all outline-none"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      <FontAwesomeIcon icon={faTag} className="text-gold mr-2" />
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all outline-none bg-white"
                    >
                      <option value="">Select a subject</option>
                      <option value="booking">Event Booking</option>
                      <option value="collaboration">Collaboration</option>
                      <option value="feedback">Feedback</option>
                      <option value="general">General Inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      <FontAwesomeIcon icon={faCommentAlt} className="text-gold mr-2" />
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Write your message here..."
                      rows={5}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all outline-none resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-gold to-gold-light text-primary font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faPaperPlane} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>

                <p className="text-center text-gray-500 text-sm mt-6 flex items-center justify-center gap-2">
                  <FontAwesomeIcon icon={faShieldAlt} className="text-gold" />
                  Your information is kept confidential
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gold mb-4">
              Frequently Asked Questions
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-2xl text-white/50">۞</span>
            </div>
            <p className="text-white/70 text-lg">
              Common questions about bookings and events
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <h4 className="text-lg font-semibold text-gold mb-3 flex items-start gap-3">
                  <FontAwesomeIcon icon={faQuestionCircle} className="mt-1 flex-shrink-0" />
                  {faq.question}
                </h4>
                <p className="text-white/80 leading-relaxed pl-8">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
