"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaAward, FaFire, FaCheck } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { useState } from "react";

export default function TrainerModal({
  trainer,
  isOpen,
  onClose,
  onHireTrainer,
  isAssigned,
  onCancelTrainer,
}) {
  const [isHiring, setIsHiring] = useState(false);

  const handleHireClick = () => {
    setIsHiring(true);
    onHireTrainer();
    setTimeout(() => {
      setIsHiring(false);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto glassmorphism rounded-2xl border border-red-600/20 shadow-2xl">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 bg-red-600 hover:bg-red-700 p-3 rounded-full transition-colors"
              >
                <FaTimes className="text-white text-lg" />
              </button>

              {/* Trainer Image */}
              <div className="relative h-96 overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                {/* Rating Badge */}
                <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-full font-bold flex items-center gap-2">
                  <FaStar className="text-yellow-400" />
                  {trainer.stats.rating}
                </div>

                {/* Specialty Badge */}
                <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur px-4 py-2 rounded-lg">
                  <p className="text-red-600 font-semibold text-sm">
                    {trainer.specialty}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Header */}
                <div className="mb-6">
                  <h2 className="text-4xl font-black text-white mb-2">
                    {trainer.name}
                  </h2>
                  <div className="flex items-center gap-2">
                    <FaFire className="text-red-600" />
                    <p className="text-gray-300 font-semibold">
                      {trainer.experience}
                    </p>
                  </div>
                </div>

                {/* Bio */}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-white mb-3">About</h3>
                  <p className="text-gray-300 leading-relaxed">{trainer.bio}</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-red-600/10 rounded-lg border border-red-600/20">
                  <div className="text-center">
                    <p className="text-sm text-gray-400 mb-2">
                      Clients Trained
                    </p>
                    <p className="text-2xl font-bold text-red-600">
                      {trainer.stats.clients}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-400 mb-2">Rating</p>
                    <div className="flex items-center justify-center gap-1">
                      <FaStar className="text-yellow-400" />
                      <p className="text-2xl font-bold text-red-600">
                        {trainer.stats.rating}
                      </p>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-400 mb-2">Sessions</p>
                    <p className="text-2xl font-bold text-red-600">
                      {trainer.stats.sessions}
                    </p>
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-white mb-3">
                    Specialties
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {trainer.specialties.map((specialty, i) => (
                      <span
                        key={i}
                        className="bg-red-600/20 text-red-400 px-3 py-1 rounded-full text-sm font-medium border border-red-600/40"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-white mb-3">
                    Certifications & Achievements
                  </h3>
                  <div className="space-y-2">
                    {trainer.certifications.map((cert, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3 bg-green-900/20 border border-green-600/20 rounded-lg"
                      >
                        <FaAward className="text-green-400 flex-shrink-0" />
                        <span className="text-green-300 font-semibold">
                          {cert}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  {!isAssigned ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleHireClick}
                      className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                    >
                      <FaStar /> Hire This Trainer
                    </motion.button>
                  ) : (
                    <>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onCancelTrainer}
                        className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                      >
                        Cancel Subscription
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onClose}
                        className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg transition-all"
                      >
                        Close
                      </motion.button>
                    </>
                  )}
                </div>

                {isAssigned && (
                  <div className="mt-4 p-4 bg-green-900/20 border border-green-600/30 rounded-lg">
                    <p className="text-green-400 text-sm">
                      ✓ You are currently subscribed with this trainer
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
