"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaCircleCheck, FaClock, FaUsers, FaTrophy } from "react-icons/fa6";
import { useAuth } from "@/context/AuthContext";
import { ConfirmationModal } from "@/components/ConfirmationModal";

export default function MembershipPage() {
  const router = useRouter();
  const { user, subscribeMembership, cancelMembership } = useAuth();
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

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

  const plans = [
    {
      id: 1,
      name: "Basic",
      price: "$29",
      period: "/month",
      description: "Perfect for fitness enthusiasts",
      highlighted: false,
      features: [
        { icon: <FaClock />, text: "24/7 gym access" },
        { icon: <FaUsers />, text: "Group classes" },
        { icon: <FaClock />, text: "Unlimited equipment" },
        { icon: <FaCircleCheck />, text: "Community forum access" },
        { icon: <FaCircleCheck />, text: "Mobile app included" },
        { icon: <FaCircleCheck />, text: "Basic progress tracking" },
      ],
      notIncluded: [
        "Personal trainer",
        "Nutrition planning",
        "Priority support",
        "Recovery programs",
      ],
    },
    {
      id: 2,
      name: "Pro",
      price: "$59",
      period: "/month",
      description: "Most popular choice",
      highlighted: true,
      badge: "BEST VALUE",
      features: [
        { icon: <FaClock />, text: "24/7 gym access" },
        { icon: <FaUsers />, text: "Unlimited group classes" },
        { icon: <FaCircleCheck />, text: "Personal trainer (2x/week)" },
        { icon: <FaCircleCheck />, text: "Custom nutrition plan" },
        { icon: <FaCircleCheck />, text: "Advanced progress tracking" },
        { icon: <FaCircleCheck />, text: "Priority email support" },
        { icon: <FaCircleCheck />, text: "Monthly fitness assessment" },
        { icon: <FaCircleCheck />, text: "Recovery guidelines" },
      ],
      notIncluded: [
        "Unlimited personal training",
        "VIP lounge access",
        "Recovery services",
      ],
    },
    {
      id: 3,
      name: "Elite",
      price: "$99",
      period: "/month",
      description: "Ultimate transformation",
      highlighted: false,
      features: [
        { icon: <FaCircleCheck />, text: "24/7 gym access" },
        { icon: <FaUsers />, text: "Unlimited group classes" },
        { icon: <FaTrophy />, text: "Unlimited personal training" },
        { icon: <FaCircleCheck />, text: "Custom meal plans" },
        { icon: <FaCircleCheck />, text: "Comprehensive progress tracking" },
        { icon: <FaCircleCheck />, text: "24/7 priority phone support" },
        { icon: <FaCircleCheck />, text: "Monthly 1-on-1 assessments" },
        { icon: <FaCircleCheck />, text: "Recovery & massage program" },
        { icon: <FaCircleCheck />, text: "VIP lounge access" },
        { icon: <FaCircleCheck />, text: "Exclusive member events" },
        { icon: <FaCircleCheck />, text: "Supplement discounts" },
        { icon: <FaCircleCheck />, text: "Competition prep coaching" },
      ],
      notIncluded: [],
    },
  ];

  const faqs = [
    {
      question: "Can I cancel my membership anytime?",
      answer:
        "Yes, you can cancel anytime with 30 days notice. No hidden fees or long-term contracts.",
    },
    {
      question: "Is there a sign-up fee?",
      answer:
        "No! There's no sign-up fee. You just pay your monthly membership fee.",
    },
    {
      question: "Can I pause my membership?",
      answer: "Yes, you can pause for up to 3 months per year if needed.",
    },
    {
      question: "Do you offer trial days?",
      answer: "Absolutely! Come visit us for a free trial class or gym tour.",
    },
    {
      question: "Can I upgrade or downgrade my plan?",
      answer:
        "Yes, you can change your plan anytime. Changes take effect the next billing cycle.",
    },
    {
      question: "What if I have more questions?",
      answer:
        "Contact us directly at info@titanfitness.com or call +1-555-111-1111",
    },
  ];

  const handleGetStarted = (plan) => {
    if (!user) {
      router.push("/login");
      return;
    }

    subscribeMembership(plan.name, plan.price);
    setSuccessMessage(`Successfully subscribed to ${plan.name} plan!`);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleCancelMembership = () => {
    cancelMembership();
    setShowCancelModal(false);
    setSuccessMessage("Membership cancelled successfully.");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  return (
    <div className="bg-black min-h-screen pt-20">
      {/* Success Message */}
      {successMessage && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-24 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-8 py-4 rounded-lg shadow-lg z-40"
        >
          {successMessage}
        </motion.div>
      )}

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={showCancelModal}
        title="Cancel Membership"
        message="Are you sure you want to cancel your membership? You will lose access to the gym and all membership benefits."
        onConfirm={handleCancelMembership}
        onCancel={() => setShowCancelModal(false)}
        confirmText="Cancel Membership"
        cancelText="Keep Membership"
        isDangerous={true}
      />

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
            Membership <span className="gradient-text-red">Plans</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Choose the perfect plan for your fitness journey. All plans include
            full gym access and community support.
          </p>
          {user?.membership && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 inline-block px-6 py-3 bg-green-600/20 border border-green-600 rounded-lg"
            >
              <p className="text-green-400 font-bold">
                Current Plan:{" "}
                <span className="text-white">{user.membership.plan}</span>
              </p>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {plans.map((plan, idx) => (
              <motion.div
                key={plan.id}
                variants={itemVariants}
                whileHover={plan.highlighted ? {} : { y: -10 }}
                className={`rounded-xl overflow-hidden transition-all ${
                  plan.highlighted
                    ? "md:scale-105 md:shadow-2xl shadow-red-600/50"
                    : ""
                }`}
              >
                <div
                  className={`h-full flex flex-col border-2 ${
                    plan.highlighted
                      ? "glassmorphism border-red-600 bg-red-600/10"
                      : "glassmorphism border-red-600/20"
                  } p-8`}
                >
                  {/* Badge */}
                  {plan.badge && (
                    <div className="mb-4 inline-block px-4 py-1 bg-red-600 text-white text-xs font-black rounded-full w-fit">
                      {plan.badge}
                    </div>
                  )}

                  {/* Current Plan Indicator */}
                  {user?.membership?.plan === plan.name && (
                    <div className="mb-4 inline-block px-4 py-1 bg-green-600 text-white text-xs font-black rounded-full w-fit">
                      CURRENT PLAN
                    </div>
                  )}

                  {/* Plan Name */}
                  <h3 className="text-3xl font-black text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-6">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-8">
                    <span className="text-5xl font-black text-red-600">
                      {plan.price}
                    </span>
                    <span className="text-gray-400">{plan.period}</span>
                  </div>

                  {/* Features */}
                  <div className="flex-grow mb-8">
                    <p className="text-xs text-gray-500 font-semibold mb-4 uppercase">
                      WHAT'S INCLUDED:
                    </p>
                    <ul className="space-y-3">
                      {plan.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-3 text-gray-300"
                        >
                          <span className="text-red-600 text-lg">
                            {feature.icon}
                          </span>
                          <span className="text-sm">{feature.text}</span>
                        </li>
                      ))}
                    </ul>

                    {plan.notIncluded.length > 0 && (
                      <div className="mt-6 pt-6 border-t border-red-600/20">
                        <p className="text-xs text-gray-500 font-semibold mb-3 uppercase">
                          NOT INCLUDED:
                        </p>
                        <ul className="space-y-2">
                          {plan.notIncluded.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-center gap-3 text-gray-500 line-through"
                            >
                              <span className="text-lg">✗</span>
                              <span className="text-sm">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleGetStarted(plan)}
                    className={`w-full py-4 rounded-lg font-bold text-lg transition-all ${
                      plan.highlighted
                        ? "bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-600/50"
                        : "border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                    }`}
                  >
                    Get Started
                  </motion.button>

                  <p className="text-xs text-gray-500 text-center mt-4">
                    Cancel anytime. No contracts.
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Current Membership Section */}
      {user?.membership && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glassmorphism rounded-xl p-8 border-2 border-green-600/50 bg-green-600/10"
            >
              <h2 className="text-3xl font-black text-white mb-4">
                Your Active Membership
              </h2>
              <p className="text-gray-300 mb-6">
                Plan:{" "}
                <span className="text-white font-bold text-xl">
                  {user.membership.plan}
                </span>
              </p>
              <p className="text-gray-300 mb-6">
                Price:{" "}
                <span className="text-white font-bold text-xl">
                  {user.membership.price}/month
                </span>
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCancelModal(true)}
                className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all"
              >
                Cancel Membership
              </motion.button>
            </motion.div>
          </div>
        </section>
      )}

      {/* Comparison Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-black text-white mb-4">
              Why Members Love{" "}
              <span className="gradient-text-red">Titan Fitness</span>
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
                icon: "🏋️",
                title: "State-of-the-Art Equipment",
                desc: "Latest gym equipment and facilities",
              },
              {
                icon: "👥",
                title: "Expert Community",
                desc: "Supportive network of fitness enthusiasts",
              },
              {
                icon: "📊",
                title: "Progress Tracking",
                desc: "Advanced analytics and assessments",
              },
              {
                icon: "🎯",
                title: "Goal Achievement",
                desc: "Proven programs for every fitness goal",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glassmorphism rounded-xl p-6 border border-red-600/20 text-center hover-glow-red card-hover"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-white mb-4">
              Frequently Asked{" "}
              <span className="gradient-text-red">Questions</span>
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glassmorphism rounded-xl p-6 border border-red-600/20 hover-glow-red"
              >
                <h3 className="text-lg font-bold text-white mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-400">{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      {!user?.membership && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-titan">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center glassmorphism p-12 rounded-2xl border-2 border-red-600"
          >
            <h2 className="text-4xl font-black mb-4 text-white">
              Ready to Join Titan Fitness?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Start your transformation today with flexible membership plans
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all"
                >
                  Get Started Now
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border-2 border-red-600 text-red-600 font-bold rounded-lg hover:bg-red-600 hover:text-white transition-all"
                >
                  Schedule Tour
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </section>
      )}
    </div>
  );
}
