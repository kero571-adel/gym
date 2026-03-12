"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaDumbbell } from "react-icons/fa6";

export const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <footer className="bg-black border-t border-red-600/20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-2 mb-4">
              <FaDumbbell className="text-2xl text-red-600" />
              <div className="text-xl font-bold">
                Titan <span className="text-red-600">Fitness</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Transform your body, unleash your power. Join the strongest fitness community.
            </p>
            <div className="flex gap-4">
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <FaFacebook size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <FaInstagram size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <FaTwitter size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <FaYoutube size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/programs" className="text-gray-400 hover:text-red-600 transition-colors">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="/classes" className="text-gray-400 hover:text-red-600 transition-colors">
                  Classes
                </Link>
              </li>
              <li>
                <Link href="/trainers" className="text-gray-400 hover:text-red-600 transition-colors">
                  Trainers
                </Link>
              </li>
              <li>
                <Link href="/membership" className="text-gray-400 hover:text-red-600 transition-colors">
                  Membership
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-red-600 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-red-600 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-400 hover:text-red-600 transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white font-bold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <p className="font-semibold text-white mb-1">Address</p>
                <p>123 Fitness Avenue, New York, NY 10001</p>
              </li>
              <li>
                <p className="font-semibold text-white mb-1">Phone</p>
                <a href="tel:+15551111111" className="hover:text-red-600 transition-colors">
                  +1 (555) 111-1111
                </a>
              </li>
              <li>
                <p className="font-semibold text-white mb-1">Email</p>
                <a href="mailto:info@titanfitness.com" className="hover:text-red-600 transition-colors">
                  info@titanfitness.com
                </a>
              </li>
              <li>
                <p className="font-semibold text-white mb-1">Hours</p>
                <p>Mon-Fri: 6AM - 10PM</p>
                <p>Sat-Sun: 7AM - 8PM</p>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-red-600/20 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center md:text-left text-gray-400 text-sm">
            <motion.p variants={itemVariants}>
              &copy; 2026 Titan Fitness Club. All rights reserved.
            </motion.p>
            <motion.div variants={itemVariants} className="flex gap-4 justify-center md:justify-end">
              <a href="#" className="hover:text-red-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-red-600 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-red-600 transition-colors">
                Cookie Policy
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};
