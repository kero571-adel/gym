"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaStar, FaAward, FaUsers, FaFire, FaCheck } from "react-icons/fa6";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import TrainerModal from "@/components/TrainerModal";

export default function TrainersPage() {
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cancellationReason, setCancellationReason] = useState("");
  const [isCancellationModalOpen, setIsCancellationModalOpen] = useState(false);
  const [trainerToCancel, setTrainerToCancel] = useState(null);
  const { user, hireTrainer, isTrainerAssigned, cancelTrainer } = useAuth();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const trainers = [
    {
      id: 1,
      name: "Marcus Stone",
      specialty: "Strength Training",
      experience: "15+ years",
      certifications: ["NASM CPT", "ISSN SPN", "Strength Coaching"],
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=500&fit=crop",
      bio: "Marcus specializes in progressive strength training and has transformed hundreds of clients. His science-based approach combines proven techniques with personalized coaching.",
      stats: { clients: "500+", rating: 4.9, sessions: "10000+" },
      specialties: ["Powerlifting", "Muscle Building", "Form Correction"],
    },
    {
      id: 2,
      name: "Alex Rivera",
      specialty: "CrossFit & HIIT",
      experience: "12+ years",
      certifications: ["CrossFit Level 2", "NASM-CES", "ISSN SPN"],
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
      bio: "Alex brings high energy and infectious enthusiasm to every session. A CrossFit competitor and HIIT specialist, Alex loves pushing clients beyond their limits safely.",
      stats: { clients: "450+", rating: 4.8, sessions: "9500+" },
      specialties: ["CrossFit", "HIIT", "Functional Fitness"],
    },
    {
      id: 3,
      name: "Jordan Blake",
      specialty: "Yoga & Wellness",
      experience: "10+ years",
      certifications: ["RYT 500", "Yoga Therapy", "Wellness Coaching"],
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop",
      bio: "Jordan combines traditional yoga wisdom with modern fitness science. Specializing in flexibility, recovery, and mindfulness to create holistic wellness programs.",
      stats: { clients: "350+", rating: 4.9, sessions: "7000+" },
      specialties: ["Yoga", "Flexibility", "Mental Wellness"],
    },
    {
      id: 4,
      name: "Chris Power",
      specialty: "Bodybuilding",
      experience: "18+ years",
      certifications: ["IFBB Pro Card", "NASM CPT", "Nutrition Specialist"],
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop",
      bio: "A professional bodybuilder with 18 years of experience. Chris helps clients build championship physiques through advanced training periodization and nutrition strategies.",
      stats: { clients: "200+", rating: 5.0, sessions: "8000+" },
      specialties: ["Bodybuilding", "Hypertrophy", "Competition Prep"],
    },
    {
      id: 5,
      name: "Emma Johnson",
      specialty: "Fat Loss & Conditioning",
      experience: "11+ years",
      certifications: ["NASM-CPT", "Health Coach Certification", "Nutrition"],
      image:
        "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=500&fit=crop",
      bio: "Emma specializes in transforming bodies through intelligent nutrition and metabolic conditioning. Her holistic approach has helped countless clients achieve sustainable fat loss.",
      stats: { clients: "480+", rating: 4.8, sessions: "9200+" },
      specialties: ["Fat Loss", "Nutrition Planning", "Metabolism"],
    },
    {
      id: 6,
      name: "David Chen",
      specialty: "Boxing & Combat Sports",
      experience: "14+ years",
      certifications: ["Professional Boxing Trainer", "Boxing Coach"],
      image:
        "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=500&fit=crop",
      bio: "David brings professional boxing expertise to fitness training. His high-energy sessions combine technique, conditioning, and confidence building for all levels.",
      stats: { clients: "350+", rating: 4.9, sessions: "8500+" },
      specialties: ["Boxing", "Kickboxing", "Combat Conditioning"],
    },
  ];

  const openTrainerModal = (trainer) => {
    setSelectedTrainer(trainer);
    setIsModalOpen(true);
  };

  const closeTrainerModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedTrainer(null), 300);
  };

  const handleHireTrainer = () => {
    if (user && selectedTrainer) {
      hireTrainer(selectedTrainer.id, selectedTrainer.name);
    }
  };

  const openCancellationModal = (trainer) => {
    setTrainerToCancel(trainer);
    setIsCancellationModalOpen(true);
    setCancellationReason("");
  };

  const closeCancellationModal = () => {
    setIsCancellationModalOpen(false);
    setTimeout(() => {
      setTrainerToCancel(null);
      setCancellationReason("");
    }, 300);
  };

  const handleCancelTrainer = () => {
    if (user && trainerToCancel) {
      cancelTrainer(trainerToCancel.id, cancellationReason);
      closeCancellationModal();
    }
  };

  if (!isMounted) return null;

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
            Meet Our Elite <span className="gradient-text-red">Trainers</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Train with certified professionals who are passionate about your
            transformation
          </p>
        </motion.div>
      </section>

      {/* Trainers Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {trainers.map((trainer, idx) => (
              <motion.div
                key={trainer.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group card-hover"
              >
                <div
                  className={`glassmorphism rounded-xl overflow-hidden h-full flex flex-col transition-all ${
                    isMounted && user && isTrainerAssigned(trainer.id)
                      ? "border-2 border-green-500 shadow-lg shadow-green-500/20"
                      : "border border-red-600/20"
                  }`}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden h-80">
                    <img
                      src={trainer.image}
                      alt={trainer.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all" />
                    <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-full font-bold flex items-center gap-2">
                      <FaStar className="text-yellow-400" />
                      {trainer.stats.rating}
                    </div>

                    {/* Assigned Badge */}
                    {isMounted && user && isTrainerAssigned(trainer.id) && (
                      <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-2 rounded-full font-bold flex items-center gap-2 animate-pulse">
                        <FaCheck size={16} />
                        Assigned
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {trainer.name}
                    </h3>
                    <p className="text-red-600 font-semibold mb-2">
                      {trainer.specialty}
                    </p>
                    <p className="text-gray-400 text-sm mb-4 flex-grow">
                      {trainer.bio}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 mb-4 p-3 bg-red-600/10 rounded-lg">
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Clients</p>
                        <p className="text-sm font-bold text-red-600">
                          {trainer.stats.clients}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Rating</p>
                        <p className="text-sm font-bold text-red-600">
                          {trainer.stats.rating}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Sessions</p>
                        <p className="text-sm font-bold text-red-600">
                          {trainer.stats.sessions}
                        </p>
                      </div>
                    </div>

                    {/* Specialties */}
                    <div className="mb-4">
                      <p className="text-xs text-gray-500 font-semibold mb-2">
                        SPECIALTIES:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {trainer.specialties.map((specialty, i) => (
                          <span
                            key={i}
                            className="text-xs bg-red-600/20 text-red-400 px-2 py-1 rounded"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Certifications */}
                    <div className="mb-4">
                      <p className="text-xs text-gray-500 font-semibold mb-2">
                        CERTIFICATIONS:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {trainer.certifications.map((cert, i) => (
                          <span
                            key={i}
                            className="text-xs bg-green-900/30 text-green-400 px-2 py-1 rounded flex items-center gap-1"
                          >
                            <FaAward size={10} /> {cert}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Experience */}
                    <div className="border-t border-red-600/20 pt-4 mb-4">
                      <p className="text-xs text-gray-500 mb-1">EXPERIENCE</p>
                      <p className="text-sm font-bold text-white">
                        {trainer.experience}
                      </p>
                    </div>

                    {/* Button */}
                    <motion.button
                      onClick={() => openTrainerModal(trainer)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all"
                    >
                      View Profile
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Train With Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Why Train With{" "}
              <span className="gradient-text-red">Titan Trainers?</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: <FaAward />,
                title: "Certified Experts",
                desc: "All trainers are certified professionals",
              },
              {
                icon: <FaUsers />,
                title: "Personalized",
                desc: "Custom programs for your goals",
              },
              {
                icon: <FaFire />,
                title: "Results Driven",
                desc: "Proven track record of success",
              },
              {
                icon: <FaStar />,
                title: "Award Winning",
                desc: "Top-rated trainers in the industry",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glassmorphism rounded-xl p-6 border border-red-600/20 text-center"
              >
                <div className="text-4xl text-red-600 mb-4 flex justify-center">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trainer Modal */}
      {selectedTrainer && (
        <TrainerModal
          trainer={selectedTrainer}
          isOpen={isModalOpen}
          onClose={closeTrainerModal}
          onHireTrainer={handleHireTrainer}
          isAssigned={
            isMounted && user ? isTrainerAssigned(selectedTrainer.id) : false
          }
          onCancelTrainer={() => {
            closeTrainerModal();
            openCancellationModal(selectedTrainer);
          }}
        />
      )}

      {/* Cancellation Confirmation Modal */}
      {trainerToCancel && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isCancellationModalOpen ? 1 : 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={closeCancellationModal}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{
              scale: isCancellationModalOpen ? 1 : 0.9,
              opacity: isCancellationModalOpen ? 1 : 0,
            }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="glassmorphism border border-red-600/30 rounded-2xl p-8 max-w-md w-full"
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-red-600/20 rounded-full flex items-center justify-center">
                <span className="text-2xl">⚠️</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">
                  Cancel Subscription
                </h3>
                <p className="text-gray-400 text-sm">
                  with {trainerToCancel.name}
                </p>
              </div>
            </div>

            {/* Confirmation Message */}
            <p className="text-gray-300 mb-6 leading-relaxed">
              Are you sure you want to cancel your subscription with trainer{" "}
              <span className="font-bold text-red-600">
                {trainerToCancel.name}
              </span>
              ? Please tell us the reason so we can improve our services.
            </p>

            {/* Reason Textarea */}
            <div className="mb-6">
              <label className="block text-gray-300 text-sm font-semibold mb-3">
                Cancellation Reason *
              </label>
              <textarea
                value={cancellationReason}
                onChange={(e) => setCancellationReason(e.target.value)}
                placeholder="Please tell us why you want to cancel..."
                className="w-full bg-black/50 border border-red-600/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600/30 resize-none"
                rows="4"
              />
              <p className="text-gray-500 text-xs mt-2">
                Note: Your feedback is very important to us
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={closeCancellationModal}
                className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg transition-all"
              >
                Cancel
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCancelTrainer}
                disabled={!cancellationReason.trim()}
                className="flex-1 py-3 bg-red-600 hover:bg-red-700 disabled:bg-red-600/50 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-all"
              >
                Confirm Cancellation
              </motion.button>
            </div>

            {/* Info Box */}
            <div className="mt-6 p-4 bg-blue-900/20 border border-blue-600/30 rounded-lg">
              <p className="text-blue-300 text-xs leading-relaxed">
                <span className="font-bold">📌 Note:</span> Your subscription
                will be canceled immediately, and you will receive a
                confirmation email.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
