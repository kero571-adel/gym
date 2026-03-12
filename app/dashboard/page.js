"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import {
  FaCalendar,
  FaFire,
  FaChartLine,
  FaTrophy,
  FaArrowRight,
  FaCheck,
} from "react-icons/fa6";

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  if (!user) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center pt-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-white mb-4">Please Login</h1>
          <Link href="/login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700"
            >
              Go to Login
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  const workoutStats = [
    {
      label: "Total Workouts",
      value: "42",
      icon: <FaFire />,
      color: "text-red-600",
    },
    {
      label: "Total Hours",
      value: "84",
      icon: <FaCalendar />,
      color: "text-orange-600",
    },
    {
      label: "Current Streak",
      value: "12 days",
      icon: <FaTrophy />,
      color: "text-yellow-500",
    },
    {
      label: "Calories Burned",
      value: "8,420",
      icon: <FaChartLine />,
      color: "text-green-600",
    },
  ];

  const upcomingClasses = [
    {
      time: "6:00 AM",
      name: "Morning Yoga",
      trainer: "Jordan Blake",
      status: "registered",
    },
    {
      time: "7:30 AM",
      name: "Strength Training",
      trainer: "Marcus Stone",
      status: "registered",
    },
    {
      time: "5:00 PM",
      name: "HIIT Blast",
      trainer: "Alex Rivera",
      status: "available",
    },
  ];

  const recentWorkouts = [
    {
      date: "March 10, 2026",
      class: "CrossFit",
      duration: "60 min",
      calories: "650",
    },
    {
      date: "March 9, 2026",
      class: "HIIT Training",
      duration: "45 min",
      calories: "520",
    },
    {
      date: "March 8, 2026",
      class: "Strength Training",
      duration: "90 min",
      calories: "720",
    },
    {
      date: "March 7, 2026",
      class: "Yoga",
      duration: "60 min",
      calories: "180",
    },
  ];

  const goals = [
    { name: "Lose 10 lbs", progress: 65, target: "March 31, 2026" },
    { name: "20 min Mile", progress: 45, target: "April 15, 2026" },
    { name: "Bench Press 225 lbs", progress: 80, target: "April 30, 2026" },
  ];

  return (
    <div className="bg-black min-h-screen pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-black text-white mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-400">Here's your fitness dashboard</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {workoutStats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glassmorphism rounded-xl p-6 border border-red-600/20"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-400 text-sm font-semibold">
                  {stat.label}
                </h3>
                <div className={`text-2xl ${stat.color}`}>{stat.icon}</div>
              </div>
              <p className="text-3xl font-black text-white">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Upcoming Classes */}
            <div className="glassmorphism rounded-xl p-8 border border-red-600/20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">
                  Upcoming Classes
                </h2>
                <Link href="/classes">
                  <span className="text-red-600 font-bold hover:text-red-400 cursor-pointer flex items-center gap-2">
                    View All <FaArrowRight />
                  </span>
                </Link>
              </div>
              <div className="space-y-3">
                {upcomingClasses.map((classItem, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="p-4 bg-gray-900/50 rounded-lg border border-red-600/10 hover:border-red-600/30 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-400">
                          {classItem.time}
                        </p>
                        <h4 className="text-lg font-bold text-white">
                          {classItem.name}
                        </h4>
                        <p className="text-sm text-gray-500">
                          with {classItem.trainer}
                        </p>
                      </div>
                      {classItem.status === "registered" ? (
                        <span className="px-4 py-2 bg-green-600/20 text-green-400 rounded-lg font-semibold flex items-center gap-2">
                          <FaCheck /> Registered
                        </span>
                      ) : (
                        <span className="px-4 py-2 bg-red-600/20 text-red-400 rounded-lg font-semibold">
                          Available
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Recent Workouts */}
            <div className="glassmorphism rounded-xl p-8 border border-red-600/20">
              <h2 className="text-2xl font-bold text-white mb-6">
                Recent Workouts
              </h2>
              <div className="space-y-3">
                {recentWorkouts.map((workout, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="p-4 bg-gray-900/50 rounded-lg border border-red-600/10"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-400">{workout.date}</p>
                        <h4 className="text-lg font-bold text-white">
                          {workout.class}
                        </h4>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-400">
                          {workout.duration}
                        </p>
                        <p className="text-lg font-bold text-red-600">
                          {workout.calories} cal
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Goals */}
            <div className="glassmorphism rounded-xl p-8 border border-red-600/20">
              <h2 className="text-2xl font-bold text-white mb-6">My Goals</h2>
              <div className="space-y-6">
                {goals.map((goal, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="text-white font-semibold">{goal.name}</h4>
                      <span className="text-red-600 font-bold">
                        {goal.progress}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${goal.progress}%` }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-red-600 to-red-700"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Target: {goal.target}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="glassmorphism rounded-xl p-8 border border-red-600/20">
              <h2 className="text-2xl font-bold text-white mb-6">
                Quick Actions
              </h2>
              <div className="space-y-3">
                <Link href="/classes">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="w-full py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all"
                  >
                    Book a Class
                  </motion.button>
                </Link>
                <Link href="/programs">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="w-full py-3 border-2 border-red-600 text-red-600 font-bold rounded-lg hover:bg-red-600 hover:text-white transition-all"
                  >
                    View Programs
                  </motion.button>
                </Link>
                <Link href="/trainers">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="w-full py-3 border-2 border-red-600 text-red-600 font-bold rounded-lg hover:bg-red-600 hover:text-white transition-all"
                  >
                    Book Trainer
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
