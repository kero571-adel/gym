"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  FaDumbbell,
  FaBullseye,
  FaTrophy,
  FaUsers,
  FaHeart,
  FaMedal,
  FaXmark,
  FaStar,
  FaClock,
  FaCheck,
} from "react-icons/fa6";

export default function Home() {
  const {
    user,
    joinProgram,
    isProgramJoined,
    removeProgram,
    hireTrainer,
    removeTrainer,
    isTrainerAssigned,
    subscribeMembership,
  } = useAuth();
  const [activeProgram, setActiveProgram] = useState(0);
  const [joinedStates, setJoinedStates] = useState({});
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedProgramToUnenroll, setSelectedProgramToUnenroll] =
    useState(null);
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [showTrainerModal, setShowTrainerModal] = useState(false);
  const [showTrainerUnenrollModal, setShowTrainerUnenrollModal] =
    useState(false);
  const [trainerHiredStates, setTrainerHiredStates] = useState({});
  const [unenrollReason, setUnenrollReason] = useState("");
  const [selectedMembership, setSelectedMembership] = useState(null);

  const handleSelectMembership = (planName) => {
    setSelectedMembership(planName);
    subscribeMembership(planName);
  };

  // Enhanced Hero animation variants
  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
    hover: {
      scale: 1.05,
      boxShadow: "0 0 30px rgba(220, 38, 38, 0.8)",
      transition: { duration: 0.3 },
    },
  };

  const titleVariants = {
    hidden: { y: 80, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.9, ease: "easeOut", delay: 0.2 },
    },
  };

  const subtitleVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut", delay: 0.4 },
    },
  };

  const ctaButtonVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut", delay: 0.6 },
    },
    hover: {
      scale: 1.1,
      boxShadow: [
        "0 0 20px rgba(220, 38, 38, 0.5)",
        "0 0 40px rgba(220, 38, 38, 0.8)",
        "0 0 20px rgba(220, 38, 38, 0.5)",
      ],
    },
  };

  const statsVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.8,
      },
    },
  };

  const statItemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const features = [
    {
      icon: <FaTrophy className="text-4xl" />,
      title: "Elite Trainers",
      description: "Certified professionals with 15+ years of experience",
      color: "from-red-600 to-red-700",
    },
    {
      icon: <FaBullseye className="text-4xl" />,
      title: "Personalized Plans",
      description: "Custom workouts tailored to your specific goals",
      color: "from-red-500 to-red-600",
    },
    {
      icon: <FaHeart className="text-4xl" />,
      title: "Track Progress",
      description: "Advanced analytics to monitor your transformation",
      color: "from-red-600 to-orange-600",
    },
  ];

  const programs = [
    {
      id: 1,
      title: "Weight Training",
      description:
        "Build muscle and strength with progressive resistance training",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop",
      difficulty: "Intermediate",
      icon: <FaDumbbell />,
    },
    {
      id: 2,
      title: "CrossFit",
      description:
        "High-intensity functional fitness for total body conditioning",
      image: "/program/Athlete_lifting_heavy_barbell_f7eb9b6599.jpeg",
      difficulty: "Advanced",
      icon: <FaTrophy />,
    },
    {
      id: 3,
      title: "HIIT",
      description: "High-intensity interval training for maximum calorie burn",
      image: "/program/Athlete_doing_hiit_battle_ropes_e2be3ee923.jpeg",
      difficulty: "Advanced",
      icon: <FaHeart />,
    },
    {
      id: 4,
      title: "Yoga & Flexibility",
      description: "Improve flexibility, balance, and mental wellness",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop",
      difficulty: "Beginner",
      icon: <FaUsers />,
    },
    {
      id: 5,
      title: "Bodybuilding",
      description: "Advanced muscle building and physique competition prep",
      image:
        "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&h=500&fit=crop",
      difficulty: "Advanced",
      icon: <FaMedal />,
    },
  ];

  const trainers = [
    {
      id: 1,
      name: "Marcus Stone",
      specialty: "Strength Training",
      experience: "15+ years",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&h=300&fit=crop",
    },
    {
      id: 2,
      name: "Alex Rivera",
      specialty: "CrossFit & HIIT",
      experience: "12+ years",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    },
    {
      id: 3,
      name: "Jordan Blake",
      specialty: "Yoga & Wellness",
      experience: "10+ years",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop",
    },
    {
      id: 4,
      name: "Chris Power",
      specialty: "Bodybuilding",
      experience: "18+ years",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop",
    },
  ];

  const testimonials = [
    {
      name: "John Smith",
      role: "Lost 50 lbs",
      text: "Titan Fitness transformed my life. The trainers are amazing and the community is incredibly supportive!",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=john",
      rating: 5,
    },
    {
      name: "Sarah Johnson",
      role: "Built Lean Muscle",
      text: "Best investment I've made in myself. The personalized plans actually work and the results are incredible.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
      rating: 5,
    },
    {
      name: "Mike Davis",
      role: "Improved Health",
      text: "The atmosphere here is motivating. I've never felt stronger and healthier. Highly recommend!",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mike",
      rating: 5,
    },
  ];

  const membershipPlans = [
    {
      name: "Basic",
      price: "$29",
      period: "/month",
      features: [
        "Gym access",
        "Basic equipment",
        "Group classes",
        "Community forum",
      ],
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$59",
      period: "/month",
      features: [
        "Everything in Basic",
        "Personal trainer (2x/week)",
        "Nutrition plan",
        "Progress tracking",
        "Priority support",
      ],
      highlighted: true,
    },
    {
      name: "Elite",
      price: "$99",
      period: "/month",
      features: [
        "Everything in Pro",
        "Unlimited personal training",
        "Custom meal plans",
        "Recovery programs",
        "VIP lounge access",
        "Monthly assessments",
      ],
      highlighted: false,
    },
  ];

  const handleEnrollProgram = (program) => {
    if (!user) {
      // Redirect to login if not logged in
      window.location.href = "/login";
      return;
    }

    // Add program to joined programs
    joinProgram(program.id, program.title);
    setJoinedStates((prev) => ({
      ...prev,
      [program.id]: true,
    }));
  };

  const handleUnenrollClick = (program) => {
    setSelectedProgramToUnenroll(program);
    setShowConfirmModal(true);
  };

  const handleConfirmUnenroll = () => {
    if (selectedProgramToUnenroll) {
      removeProgram(selectedProgramToUnenroll.id);
      setJoinedStates((prev) => ({
        ...prev,
        [selectedProgramToUnenroll.id]: false,
      }));
      setShowConfirmModal(false);
      setSelectedProgramToUnenroll(null);
    }
  };

  const handleCancelUnenroll = () => {
    setShowConfirmModal(false);
    setSelectedProgramToUnenroll(null);
  };

  const handleTrainerViewProfile = (trainer) => {
    setSelectedTrainer(trainer);
    setShowTrainerModal(true);
  };

  const handleCloseTrainerModal = () => {
    setShowTrainerModal(false);
    setSelectedTrainer(null);
  };

  const handleHireTrainer = (trainer) => {
    if (!user) {
      window.location.href = "/login";
      return;
    }

    hireTrainer(trainer.id, trainer.name);
    setTrainerHiredStates((prev) => ({
      ...prev,
      [trainer.id]: true,
    }));
  };

  const handleUnenrollTrainerClick = (trainer) => {
    setSelectedTrainer(trainer);
    setUnenrollReason("");
    setShowTrainerUnenrollModal(true);
  };

  const handleConfirmTrainerUnenroll = () => {
    if (selectedTrainer && unenrollReason.trim()) {
      removeTrainer(selectedTrainer.id);
      setTrainerHiredStates((prev) => ({
        ...prev,
        [selectedTrainer.id]: false,
      }));
      setShowTrainerUnenrollModal(false);
      setSelectedTrainer(null);
      setUnenrollReason("");
    }
  };

  const handleCancelTrainerUnenroll = () => {
    setShowTrainerUnenrollModal(false);
    setSelectedTrainer(null);
    setUnenrollReason("");
  };

  useEffect(() => {
    // Initialize joined states based on current user data
    if (user) {
      const states = {};
      user.joinedPrograms?.forEach((program) => {
        states[program.id] = true;
      });
      setJoinedStates(states);

      const trainerStates = {};
      user.assignedTrainers?.forEach((trainer) => {
        trainerStates[trainer.id] = true;
      });
      setTrainerHiredStates(trainerStates);

      // Initialize selected membership from user data
      if (user.membership?.plan) {
        setSelectedMembership(user.membership.plan);
      }
    }
  }, [user]);

  return (
    <div className="bg-black min-h-screen overflow-hidden">
      {/* Hero Section - Premium Bodybuilder Theme */}
      <section
        className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/A_beginner_athlete_learning_crossfit_training_with_delpmaspu.png')`,
        }}
      >
        <div className="absolute inset-0 bg-black/80"></div>
        {/* Multi-layer Dark Overlay for Better Text Contrast */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 -z-10"
        >
          {/* Heavy primary dark overlay */}
          <div className="absolute inset-0 bg-black/70" />
          {/* Strong gradient overlay - bottom to top */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/75" />
          {/* Secondary diagonal gradient for depth */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/50 to-black/65" />

          {/* Radial overlay at center for focus */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.85) 100%)",
            }}
          />

          {/* Additional vignette effect */}
          <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.7)]" />
        </motion.div>

        {/* Hero Content Container */}
        <motion.div
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center max-w-5xl mx-auto w-full"
        >
          {/* Badge - Fire Badge */}

          <motion.span
            className="inline-block px-6 py-3 border-2 border-red-600 rounded-full text-red-600 text-sm font-bold bg-black/40 backdrop-blur-sm hover:bg-black/60 cursor-pointer transition-colors"
            whileHover={{ textShadow: "0 0 20px rgba(220, 38, 38, 0.8)" }}
          >
            🔥 UNLEASH YOUR POWER
          </motion.span>

          {/* Main Heading - Split Animation */}
          <div className="overflow-hidden">
            <motion.h1
              variants={titleVariants}
              className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 leading-tight text-white drop-shadow-2xl"
            >
              <span className="block mb-2">Transform Your Body.</span>
              <span className="block bg-linear-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent drop-shadow-lg">
                Unleash Your Power.
              </span>
            </motion.h1>
          </div>

          {/* Subheading */}
          <motion.p
            variants={subtitleVariants}
            className="text-lg sm:text-xl text-gray-100 mb-10 max-w-3xl mx-auto leading-relaxed drop-shadow-lg font-medium"
          >
            Join the strongest fitness community and start your transformation
            today. Elite trainers, personalized programs, and proven results
            await you.
          </motion.p>

          {/* CTA Button with Enhanced Glow */}

          <Link href="/programs">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="relative mb-6 px-10 py-5 bg-linear-to-r from-red-600 to-red-700 text-white font-bold rounded-lg text-lg hover:from-red-500 hover:to-red-600 transition-all shadow-2xl border border-red-400/30 group overflow-hidden"
            >
              {/* Animated background shine effect */}
              <span className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform group-hover:translate-x-full transition-all duration-700" />

              <span className="relative flex items-center justify-center gap-2">
                Explore Programs
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
            </motion.button>
          </Link>

          {/* Stats Section - Staggered Animation */}
          <motion.div
            className="grid grid-cols-3 gap-6 md:gap-8 max-w-2xl mx-auto"
            variants={statsVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={statItemVariants}
              className="p-4 glassmorphism rounded-lg border border-red-600/30 hover:border-red-600/60 transition-all hover-glow-red"
            >
              <motion.div
                className="text-2xl sm:text-4xl font-black text-red-500 mb-2"
                whileInView={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.6, delay: 1.2 }}
              >
                15K+
              </motion.div>
              <p className="text-gray-300 text-sm md:text-base font-semibold">
                Active Members
              </p>
            </motion.div>

            <motion.div
              variants={statItemVariants}
              className="p-4 glassmorphism rounded-lg border border-red-600/30 hover:border-red-600/60 transition-all hover-glow-red"
            >
              <motion.div
                className="text-2xl sm:text-4xl font-black text-red-500 mb-2"
                whileInView={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.6, delay: 1.3 }}
              >
                50+
              </motion.div>
              <p className="text-gray-300 text-sm md:text-base font-semibold">
                Elite Trainers
              </p>
            </motion.div>

            <motion.div
              variants={statItemVariants}
              className="p-4 glassmorphism rounded-lg border border-red-600/30 hover:border-red-600/60 transition-all hover-glow-red"
            >
              <motion.div
                className="text-2xl sm:text-4xl font-black text-red-500 mb-2"
                whileInView={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.6, delay: 1.4 }}
              >
                100+
              </motion.div>
              <p className="text-gray-300 text-sm md:text-base font-semibold">
                Programs
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Animated accent lines */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 -z-5 h-32 bg-linear-to-t from-black via-black/50 to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        />
      </section>

      {/* Why Choose Titan Fitness */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Why Choose{" "}
              <span className="gradient-text-red">Titan Fitness?</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Experience the difference with our comprehensive fitness ecosystem
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className={`p-8 glassmorphism rounded-xl hover-glow-red card-hover border border-red-600/20`}
              >
                <div
                  className={`text-5xl mb-4 bg-linear-to-br ${feature.color} bg-clip-text text-transparent`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Featured <span className="gradient-text-red">Programs</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Choose from our premium fitness programs designed for all levels
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {programs.map((program, idx) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg h-64 mb-4">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-all" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-5xl text-red-600">{program.icon}</div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-600 transition-colors">
                  {program.title}
                </h3>
                <p className="text-gray-400 text-sm mb-3">
                  {program.description}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      program.difficulty === "Beginner"
                        ? "bg-green-900/50 text-green-400"
                        : program.difficulty === "Intermediate"
                        ? "bg-yellow-900/50 text-yellow-400"
                        : "bg-red-900/50 text-red-400"
                    }`}
                  >
                    {program.difficulty}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    className="text-red-600 font-bold hover:text-red-400 transition-colors"
                  >
                    →
                  </motion.button>
                </div>
                {joinedStates[program.id] ? (
                  <button
                    onClick={() => handleUnenrollClick(program)}
                    className="mt-4 w-full py-2 rounded-lg font-bold transition-all bg-gray-600 text-gray-300 hover:bg-red-700 hover:text-white"
                  >
                    Unenroll
                  </button>
                ) : (
                  <button
                    onClick={() => handleEnrollProgram(program)}
                    className="mt-4 w-full py-2 rounded-lg font-bold transition-all bg-red-600 text-white hover:bg-red-700"
                  >
                    Enroll Now
                  </button>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/programs">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all btn-hover"
              >
                View All Programs
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-gray-900 rounded-xl p-8 max-w-md w-full border-2 border-red-600 glassmorphism"
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Confirm Unenrollment
            </h3>
            <p className="text-gray-300 mb-6">
              Are you sure you want to unenroll from{" "}
              <span className="font-bold text-red-600">
                {selectedProgramToUnenroll?.title}
              </span>
              ? You can always enroll again later.
            </p>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCancelUnenroll}
                className="flex-1 py-3 rounded-lg font-bold border-2 border-gray-600 text-gray-300 hover:border-gray-500 transition-all"
              >
                Cancel
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleConfirmUnenroll}
                className="flex-1 py-3 rounded-lg font-bold bg-red-600 text-white hover:bg-red-700 transition-all"
              >
                Unenroll
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Trainer Profile Modal */}
      {showTrainerModal && selectedTrainer && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 py-8"
          onClick={handleCloseTrainerModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-gray-900 rounded-xl overflow-hidden border-2 border-red-600 glassmorphism max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCloseTrainerModal}
              className="absolute top-4 right-4 z-10 p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
            >
              <FaXmark size={20} />
            </motion.button>

            {/* Trainer Image */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={selectedTrainer.image}
                alt={selectedTrainer.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Trainer Details */}
            <div className="p-8">
              <h2 className="text-3xl font-black text-white mb-2">
                {selectedTrainer.name}
              </h2>
              <p className="text-red-600 font-bold text-lg mb-4">
                {selectedTrainer.specialty}
              </p>

              {/* Experience */}
              <div className="flex items-center gap-3 mb-6 p-4 bg-gray-800/50 rounded-lg">
                <FaClock className="text-red-600 text-2xl" />
                <div>
                  <p className="text-gray-400 text-sm">Experience</p>
                  <p className="text-white font-bold">
                    {selectedTrainer.experience}
                  </p>
                </div>
              </div>

              {/* About */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <FaStar className="text-red-600" />
                  About
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Meet {selectedTrainer.name}, a certified fitness professional
                  with {selectedTrainer.experience} of experience in{" "}
                  {selectedTrainer.specialty.toLowerCase()}. Dedicated to
                  helping clients achieve their fitness goals with personalized
                  training programs and expert guidance.
                </p>
              </div>

              {/* Specialties */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <FaCheck className="text-red-600" />
                  Specialties
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-red-600/20 rounded-lg border border-red-600/30">
                    <p className="text-white font-semibold">
                      {selectedTrainer.specialty}
                    </p>
                  </div>
                  <div className="p-3 bg-red-600/20 rounded-lg border border-red-600/30">
                    <p className="text-white font-semibold">
                      Nutrition Coaching
                    </p>
                  </div>
                  <div className="p-3 bg-red-600/20 rounded-lg border border-red-600/30">
                    <p className="text-white font-semibold">
                      Personalized Plans
                    </p>
                  </div>
                  <div className="p-3 bg-red-600/20 rounded-lg border border-red-600/30">
                    <p className="text-white font-semibold">
                      Performance Track
                    </p>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <span className="text-yellow-400 text-2xl">★★★★★</span>
                <p className="text-gray-400">(4.9/5 from 150+ clients)</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCloseTrainerModal}
                  className="flex-1 py-3 rounded-lg font-bold border-2 border-gray-600 text-gray-300 hover:border-gray-500 transition-all"
                >
                  Close
                </motion.button>
                {trainerHiredStates[selectedTrainer.id] ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      handleCloseTrainerModal();
                      handleUnenrollTrainerClick(selectedTrainer);
                    }}
                    className="flex-1 py-3 rounded-lg font-bold bg-gray-600 text-gray-300 hover:bg-red-700 hover:text-white transition-all"
                  >
                    Unenroll
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      handleHireTrainer(selectedTrainer);
                      handleCloseTrainerModal();
                    }}
                    className="flex-1 py-3 rounded-lg font-bold bg-red-600 text-white hover:bg-red-700 transition-all"
                  >
                    Hire Trainer
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Trainer Unenroll Confirmation Modal */}
      {showTrainerUnenrollModal && selectedTrainer && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-gray-900 rounded-xl p-8 max-w-md w-full border-2 border-red-600 glassmorphism"
          >
            <h3 className="text-2xl font-bold text-white mb-2">
              Unenroll from Trainer
            </h3>
            <p className="text-gray-300 mb-6">
              You're about to unenroll from{" "}
              <span className="font-bold text-red-600">
                {selectedTrainer.name}
              </span>
              . Please tell us why you're leaving.
            </p>

            {/* Reason Textarea */}
            <textarea
              value={unenrollReason}
              onChange={(e) => setUnenrollReason(e.target.value)}
              placeholder="Tell us your reason for unenrolling (required)..."
              className="w-full p-4 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition-colors resize-none mb-4"
              rows="4"
            />

            {/* Character count */}
            <p className="text-gray-400 text-xs mb-4">
              {unenrollReason.length}/200 characters
            </p>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCancelTrainerUnenroll}
                className="flex-1 py-3 rounded-lg font-bold border-2 border-gray-600 text-gray-300 hover:border-gray-500 transition-all"
              >
                Cancel
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleConfirmTrainerUnenroll}
                disabled={!unenrollReason.trim()}
                className={`flex-1 py-3 rounded-lg font-bold transition-all ${
                  unenrollReason.trim()
                    ? "bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                    : "bg-red-900/50 text-red-300/50 cursor-not-allowed"
                }`}
              >
                Confirm
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Trainers Highlight */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Meet Our <span className="gradient-text-red">Elite Trainers</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Train with certified professionals who are passionate about your
              success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainers.map((trainer, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group card-hover"
              >
                <div className="relative overflow-hidden rounded-lg mb-4 h-64">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all" />
                  <div className="absolute inset-0 flex items-end p-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleTrainerViewProfile(trainer)}
                      className="w-full px-4 py-2 bg-red-600 text-white font-bold rounded hover:bg-red-700 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      View Profile
                    </motion.button>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">
                  {trainer.name}
                </h3>
                <p className="text-red-600 font-semibold mb-2">
                  {trainer.specialty}
                </p>
                <p className="text-gray-400 text-sm mb-4">
                  {trainer.experience} of experience
                </p>
                {trainerHiredStates[trainer.id] ? (
                  <button
                    onClick={() => handleUnenrollTrainerClick(trainer)}
                    className="w-full px-4 py-2 bg-gray-600 text-gray-300 font-bold rounded hover:bg-red-700 hover:text-white transition-colors"
                  >
                    Unenroll
                  </button>
                ) : (
                  <button
                    onClick={() => handleHireTrainer(trainer)}
                    className="w-full px-4 py-2 bg-red-600 text-white font-bold rounded hover:bg-red-700 transition-colors"
                  >
                    Hire Trainer
                  </button>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/trainers">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-red-600 text-red-600 font-bold rounded-lg hover:bg-red-600 hover:text-white transition-all"
              >
                View All Trainers
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Member <span className="gradient-text-red">Success Stories</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Real transformations from real people in our community
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="p-8 glassmorphism rounded-xl border border-red-600/20 hover-glow-red card-hover"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 border-2 border-red-600"
                  />
                  <div>
                    <h4 className="text-white font-bold">{testimonial.name}</h4>
                    <p className="text-red-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-red-600 text-lg">
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="text-gray-300 italic">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Membership <span className="gradient-text-red">Plans</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Choose the perfect plan for your fitness journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {membershipPlans.map((plan, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className={`rounded-xl p-8 transition-all ${
                  selectedMembership === plan.name
                    ? "glassmorphism border-2 border-green-500 shadow-lg shadow-green-500/50 scale-105"
                    : plan.highlighted
                    ? "glassmorphism border-2 border-red-600 shadow-lg shadow-red-600/50 scale-105"
                    : "glassmorphism border border-red-600/20"
                }`}
              >
                {plan.highlighted && (
                  <div className="mb-4 inline-block px-4 py-1 bg-red-600 text-white text-xs font-bold rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-black text-white mb-2">
                  {plan.name}
                </h3>
                <div className="mb-6">
                  <span className="text-4xl font-black text-red-600">
                    {plan.price}
                  </span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-300">
                      <span className="text-red-600 mr-3 font-bold">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>{" "}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectMembership(plan.name);
                  }}
                  className={`w-full py-3 rounded-lg font-bold transition-all ${
                    selectedMembership === plan.name
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : plan.highlighted
                      ? "bg-red-600 text-white hover:bg-red-700"
                      : "border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                  }`}
                >
                  {selectedMembership === plan.name
                    ? "✓ Selected"
                    : "Choose Plan"}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - Only show if not logged in */}
      {!user && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-titan">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center glassmorphism p-12 rounded-2xl border-2 border-red-600"
          >
            <h2 className="text-4xl font-black mb-4 text-white">
              Ready to Transform?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Join thousands of members who've already transformed their lives
              with Titan Fitness Club
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all btn-hover"
                >
                  Start Now
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border-2 border-red-600 text-red-600 font-bold rounded-lg hover:bg-red-600 hover:text-white transition-all"
                >
                  Contact Us
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </section>
      )}
    </div>
  );
}
