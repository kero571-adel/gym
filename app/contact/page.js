"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaMapLocationDot,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaFacebook,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa6";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    alert("Thank you for contacting us! We'll respond shortly.");
  };

  return (
    <div className="bg-black min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative min-h-80 flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-titan">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600 opacity-10 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 text-shadow-glow">
            Get in <span className="gradient-text-red">Touch</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Contact us anytime!
          </p>
        </motion.div>
      </section>

      {/* Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glassmorphism rounded-xl p-6 border border-red-600/20">
              <div className="flex items-start gap-4">
                <FaMapLocationDot className="text-3xl text-red-600 flex-shrink-0 mt-2" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Address</h3>
                  <p className="text-gray-400">
                    123 Fitness Avenue, New York, NY 10001
                  </p>
                </div>
              </div>
            </div>

            <div className="glassmorphism rounded-xl p-6 border border-red-600/20">
              <div className="flex items-start gap-4">
                <FaPhone className="text-3xl text-red-600 flex-shrink-0 mt-2" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                  <p className="text-gray-400">+1 (555) 111-1111</p>
                  <p className="text-gray-400">+1 (555) 222-2222</p>
                </div>
              </div>
            </div>

            <div className="glassmorphism rounded-xl p-6 border border-red-600/20">
              <div className="flex items-start gap-4">
                <FaEnvelope className="text-3xl text-red-600 flex-shrink-0 mt-2" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Email</h3>
                  <p className="text-gray-400">info@titanfitness.com</p>
                  <p className="text-gray-400">support@titanfitness.com</p>
                </div>
              </div>
            </div>

            <div className="glassmorphism rounded-xl p-6 border border-red-600/20">
              <div className="flex items-start gap-4">
                <FaClock className="text-3xl text-red-600 flex-shrink-0 mt-2" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Hours</h3>
                  <p className="text-gray-400">Mon-Fri: 6:00 AM - 10:00 PM</p>
                  <p className="text-gray-400">Sat-Sun: 7:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>

            <div className="glassmorphism rounded-xl p-6 border border-red-600/20">
              <h3 className="text-xl font-bold text-white mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <motion.a
                  whileHover={{ scale: 1.2 }}
                  href="#"
                  className="text-gray-400 hover:text-red-600 transition-colors text-2xl"
                >
                  <FaFacebook />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.2 }}
                  href="#"
                  className="text-gray-400 hover:text-red-600 transition-colors text-2xl"
                >
                  <FaInstagram />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.2 }}
                  href="#"
                  className="text-gray-400 hover:text-red-600 transition-colors text-2xl"
                >
                  <FaTwitter />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="glassmorphism rounded-xl p-8 border border-red-600/20">
              <h2 className="text-3xl font-bold text-white mb-6">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-900 border border-red-600/30 rounded-lg text-white placeholder-gray-500 focus:border-red-600 focus:outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-900 border border-red-600/30 rounded-lg text-white placeholder-gray-500 focus:border-red-600 focus:outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-900 border border-red-600/30 rounded-lg text-white placeholder-gray-500 focus:border-red-600 focus:outline-none transition-colors"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-red-600/30 rounded-lg text-white placeholder-gray-500 focus:border-red-600 focus:outline-none transition-colors"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 bg-gray-900 border border-red-600/30 rounded-lg text-white placeholder-gray-500 focus:border-red-600 focus:outline-none transition-colors resize-none"
                    placeholder="Your message here..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-full py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all"
                >
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden h-96 border-2 border-red-600/30"
          >
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              title="Titan Fitness Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00601592346874!3d40.71455657130841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316bb7e8bd%3A0x3b89fba20e6e3e4f!2s123%20Fitness%20Ave%2C%20New%20York%2C%20NY%2010001!5e0!3m2!1sen!2sus!4v1234567890"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
