"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import {
  FaDumbbell,
  FaTarget,
  FaTrophy,
  FaUsers,
  FaHeart,
  FaMedal,
  FaFire,
  FaCheck,
  FaX,
} from "react-icons/fa6";

export default function ProgramsPage() {
  const { user, joinProgram, leaveProgram, isProgramJoined } = useAuth();
  const router = useRouter();
  const [confirmModal, setConfirmModal] = useState(null);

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

  const programs = [
    {
      id: 1,
      title: "Weight Training",
      description:
        "Build muscle and strength with progressive resistance training. Perfect for beginners and advanced lifters.",
      fullDescription:
        "Our weight training program focuses on progressive overload, proper form, and compound movements to maximize strength gains.",
      image: "/program/Athlete_doing_hiit_battle_ropes_e2be3ee923.jpeg",
      difficulty: "Intermediate",
      duration: "12 weeks",
      benefits: ["Build muscle", "Increase strength", "Improve metabolism"],
      price: "$49/month",
    },
    {
      id: 2,
      title: "CrossFit",
      description:
        "High-intensity functional fitness combining weightlifting, gymnastics, and metabolic conditioning.",
      fullDescription:
        "CrossFit is a constantly varied functional movement executed at high intensity. Combine Olympic lifting, gymnastics, and cardio.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop",
      difficulty: "Advanced",
      duration: "Ongoing",
      benefits: ["Full body workout", "Community driven", "Scalable intensity"],
      price: "$79/month",
    },
    {
      id: 3,
      title: "HIIT Training",
      description:
        "High-intensity interval training for maximum calorie burn and cardiovascular improvement in minimal time.",
      fullDescription:
        "HIIT sessions alternate between intense bursts of exercise and recovery periods, proven to boost metabolism.",
      image:
        "/program/Athlete_lifting_heavy_barbell_f7eb9b6599.jpeg",
      difficulty: "Advanced",
      duration: "8 weeks",
      icon: <FaHeart />,
      benefits: ["Burn calories", "Improve cardio", "Time efficient"],
      price: "$39/month",
    },
    {
      id: 4,
      title: "Yoga & Flexibility",
      description:
        "Improve flexibility, balance, and mental wellness through guided yoga practices for all levels.",
      fullDescription:
        "From Hatha to Vinyasa, our yoga programs improve flexibility, strength, and mental clarity.",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop",
      difficulty: "Beginner",
      duration: "Ongoing",

      benefits: ["Flexibility", "Mental health", "Injury prevention"],
      price: "$29/month",
    },
    {
      id: 5,
      title: "Bodybuilding",
      description:
        "Advanced muscle building program with periodized training and nutrition guidance for competition prep.",
      fullDescription:
        "Comprehensive bodybuilding program including periodization, advanced training splits, and competition coaching.",
      image:
        "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
      difficulty: "Advanced",
      duration: "16 weeks",
      benefits: ["Muscle hypertrophy", "Competition ready", "Expert coaching"],
      price: "$99/month",
    },
    {
      id: 6,
      title: "Fat Loss",
      description:
        "Specialized program combining cardio, strength training, and nutrition for effective fat loss.",
      fullDescription:
        "Scientific approach to fat loss combining caloric deficit, progressive training, and metabolic optimization.",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
      difficulty: "Intermediate",
      duration: "12 weeks",

      benefits: ["Burn fat", "Keep muscle", "Sustainable results"],
      price: "$59/month",
    },
  ];

  const handleEnrollClick = (program) => {
    if (!user) {
      router.push("/login?redirect=/programs");
      return;
    }
    joinProgram(program.id, program.title);
  };

  const handleLeaveClick = (program) => {
    setConfirmModal(program);
  };

  const confirmLeaveProgram = () => {
    if (confirmModal) {
      leaveProgram(confirmModal.id);
      setConfirmModal(null);
    }
  };

  return (
    <div className="bg-black min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative min-h-96 flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-titan">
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
            Our Fitness <span className="gradient-text-red">Programs</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Choose from our premium collection of professionally designed
            programs for all fitness levels
          </p>
        </motion.div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {programs.map((program, idx) => {
              const joined = isProgramJoined(program.id);
              return (
                <motion.div
                  key={program.id}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="group card-hover"
                >
                  <div className="glassmorphism rounded-xl overflow-hidden border border-red-600/20 h-full flex flex-col">
                    {/* Image */}
                    <div className="relative overflow-hidden h-64">
                      <img
                        src={program.image}
                        alt={program.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all" />
                      <div className="absolute top-4 left-4">
                        <span
                          className={`text-sm font-bold px-3 py-1 rounded-full ${
                            program.difficulty === "Beginner"
                              ? "bg-green-600 text-white"
                              : program.difficulty === "Intermediate"
                              ? "bg-yellow-600 text-white"
                              : "bg-red-600 text-white"
                          }`}
                        >
                          {program.difficulty}
                        </span>
                      </div>
                      {joined && (
                        <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                          <FaCheck /> Joined
                        </div>
                      )}
                      {/* <div className="absolute top-4 right-4 text-4xl text-red-600">
                        {program.icon}
                      </div> */}
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-grow flex flex-col">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {program.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-4 flex-grow">
                        {program.description}
                      </p>

                      {/* Benefits */}
                      <div className="mb-4">
                        <p className="text-xs text-gray-500 font-semibold mb-2">
                          KEY BENEFITS:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {program.benefits.map((benefit, i) => (
                            <span
                              key={i}
                              className="text-xs bg-red-600/20 text-red-400 px-2 py-1 rounded"
                            >
                              {benefit}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="border-t border-red-600/20 pt-4 flex justify-between items-center mb-4">
                        <div>
                          <p className="text-xs text-gray-500">Duration</p>
                          <p className="text-sm font-bold text-white">
                            {program.duration}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">Price</p>
                          <p className="text-sm font-bold text-red-600">
                            {program.price}
                          </p>
                        </div>
                      </div>

                      {/* Button */}
                      {joined ? (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleLeaveClick(program)}
                          className="w-full py-3 bg-gray-700 text-white font-bold rounded-lg hover:bg-gray-600 transition-all"
                        >
                          Leave Program
                        </motion.button>
                      ) : (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleEnrollClick(program)}
                          className="w-full py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all"
                        >
                          Enroll Now
                        </motion.button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-titan">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center glassmorphism p-12 rounded-2xl border-2 border-red-600"
        >
          <h2 className="text-4xl font-black mb-4 text-white">
            Need Help Choosing?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Contact our trainers for a personalized program recommendation
          </p>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all"
            >
              Get Recommendation
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Leave Program Confirmation Modal */}
      {confirmModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setConfirmModal(null)}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gray-900 rounded-xl p-8 max-w-md w-full border-2 border-red-600"
          >
            <h3 className="text-2xl font-bold text-white mb-3">
              Leave Program?
            </h3>
            <p className="text-gray-300 mb-6">
              Are you sure you want to leave{" "}
              <strong>{confirmModal.title}</strong>? You can rejoin anytime.
            </p>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setConfirmModal(null)}
                className="flex-1 px-4 py-3 bg-gray-700 text-white font-bold rounded-lg hover:bg-gray-600 transition-all flex items-center justify-center gap-2"
              >
                <FaX /> Cancel
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={confirmLeaveProgram}
                className="flex-1 px-4 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all"
              >
                Leave Program
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
