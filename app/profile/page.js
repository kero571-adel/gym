"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import {
  FaUser,
  FaEnvelope,
  FaCalendar,
  FaCrown,
  FaPencil,
  FaFloppyDisk,
  FaX,
  FaCamera,
  FaFire,
  FaTrophy,
  FaUsers,
  FaCheck,
  FaChartLine,
  FaArrowRight,
} from "react-icons/fa6";

export default function ProfilePage() {
  const { user, updateUser, logout, updateAvatar } = useAuth();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [showAvatarUpload, setShowAvatarUpload] = useState(false);
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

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

  const handleSave = () => {
    updateUser(formData);
    setEditing(false);
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateAvatar(reader.result);
        setShowAvatarUpload(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  // Mock data for dashboard stats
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

  const tabs = [
    { id: "overview", label: "Overview", icon: <FaUser /> },
    { id: "classes", label: "Classes", icon: <FaCalendar /> },
    { id: "programs", label: "Programs", icon: <FaTrophy /> },
    { id: "trainers", label: "Trainers", icon: <FaUsers /> },
    { id: "membership", label: "Membership", icon: <FaCrown /> },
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
          <h1 className="text-5xl font-black text-white mb-2">My Profile</h1>
          <p className="text-gray-400">
            Manage your account and fitness journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Profile Card Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="glassmorphism rounded-xl p-8 border border-red-600/20 text-center sticky top-24">
              <div className="relative mb-4 inline-block">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-32 h-32 rounded-full mx-auto border-4 border-red-600 object-cover"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full mx-auto border-4 border-red-600 bg-red-600 flex items-center justify-center text-white text-4xl font-bold">
                    {getInitials(user.name)}
                  </div>
                )}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={() => setShowAvatarUpload(true)}
                  className="absolute bottom-0 right-0 bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-all"
                >
                  <FaCamera />
                </motion.button>
              </div>

              {showAvatarUpload && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-red-600/20 rounded-lg"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full px-3 py-2 bg-red-600 text-white font-semibold rounded text-sm hover:bg-red-700"
                  >
                    Choose Image
                  </motion.button>
                </motion.div>
              )}

              <h2 className="text-2xl font-bold text-white mb-2">
                {user.name}
              </h2>
              <p className="text-gray-400 mb-4 break-all text-sm">
                {user.email}
              </p>

              {user.membership ? (
                <div className="mb-6 p-4 bg-red-600/10 rounded-lg border border-red-600/30">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <FaCrown className="text-yellow-500" />
                    <p className="text-sm text-gray-400">Current Membership</p>
                  </div>
                  <p className="text-xl font-bold text-red-600">
                    {user.membership.plan}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {user.membership.price}
                  </p>
                </div>
              ) : (
                <div className="mb-6 p-4 bg-gray-900/50 rounded-lg border border-red-600/20">
                  <p className="text-sm text-gray-400 mb-3">
                    No Active Membership
                  </p>
                  <Link href="/membership">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      className="w-full px-3 py-2 bg-red-600 text-white font-semibold rounded text-sm hover:bg-red-700"
                    >
                      Get Membership
                    </motion.button>
                  </Link>
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={handleLogout}
                className="w-full py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all"
              >
                Logout
              </motion.button>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3"
          >
            {/* Tab Navigation */}
            <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? "bg-red-600 text-white"
                      : "bg-gray-900/50 text-gray-300 hover:text-red-600"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </motion.button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              {/* Overview Tab */}
              {activeTab === "overview" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  {/* Account Information */}
                  <div className="glassmorphism rounded-xl p-8 border border-red-600/20">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-2xl font-bold text-white">
                        Account Information
                      </h3>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={() => setEditing(!editing)}
                        className="p-2 bg-red-600/20 text-red-600 rounded-lg hover:bg-red-600/30 transition-all"
                      >
                        {editing ? <FaX /> : <FaPencil />}
                      </motion.button>
                    </div>

                    {!editing ? (
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-900/50 rounded-lg border border-red-600/10">
                          <p className="text-gray-500 text-sm mb-1">
                            Full Name
                          </p>
                          <p className="text-white text-lg font-semibold">
                            {user.name}
                          </p>
                        </div>
                        <div className="p-4 bg-gray-900/50 rounded-lg border border-red-600/10">
                          <p className="text-gray-500 text-sm mb-1">
                            Email Address
                          </p>
                          <p className="text-white text-lg font-semibold">
                            {user.email}
                          </p>
                        </div>
                        <div className="p-4 bg-gray-900/50 rounded-lg border border-red-600/10">
                          <p className="text-gray-500 text-sm mb-1">
                            Join Date
                          </p>
                          <p className="text-white text-lg font-semibold">
                            {new Date(user.joinDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-300 mb-2">
                            Full Name
                          </label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="w-full px-4 py-3 bg-gray-900 border-2 border-red-600/30 rounded-lg text-white focus:border-red-600 outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-300 mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              })
                            }
                            className="w-full px-4 py-3 bg-gray-900 border-2 border-red-600/30 rounded-lg text-white focus:border-red-600 outline-none transition-colors"
                          />
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          onClick={handleSave}
                          className="w-full py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                        >
                          <FaFloppyDisk /> Save Changes
                        </motion.button>
                      </div>
                    )}
                  </div>

                  {/* Workout Stats */}
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-6">
                      Your Stats
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {workoutStats.map((stat, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="glassmorphism rounded-xl p-6 border border-red-600/20"
                        >
                          <div className="flex items-center justify-between mb-4">
                            <p className="text-gray-400 text-sm font-semibold">
                              {stat.label}
                            </p>
                            <div className={`text-2xl ${stat.color}`}>
                              {stat.icon}
                            </div>
                          </div>
                          <p className="text-3xl font-black text-white">
                            {stat.value}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Account Stats Summary */}
                  <div className="grid grid-cols-2 gap-4">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="glassmorphism rounded-xl p-6 border border-red-600/20 text-center"
                    >
                      <p className="text-gray-400 text-sm mb-2">
                        Programs Joined
                      </p>
                      <p className="text-3xl font-bold text-red-600">
                        {user.joinedPrograms?.length || 0}
                      </p>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="glassmorphism rounded-xl p-6 border border-red-600/20 text-center"
                    >
                      <p className="text-gray-400 text-sm mb-2">
                        Trainers Assigned
                      </p>
                      <p className="text-3xl font-bold text-red-600">
                        {user.assignedTrainers?.length || 0}
                      </p>
                    </motion.div>
                  </div>

                  {/* Quick Goals */}
                  <div className="glassmorphism rounded-xl p-8 border border-red-600/20">
                    <h3 className="text-2xl font-bold text-white mb-6">
                      My Goals
                    </h3>
                    <div className="space-y-6">
                      {goals.map((goal, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <div className="flex justify-between items-center mb-2">
                            <h4 className="text-white font-semibold">
                              {goal.name}
                            </h4>
                            <span className="text-red-600 font-bold">
                              {goal.progress}%
                            </span>
                          </div>
                          <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${goal.progress}%` }}
                              transition={{ duration: 1, delay: idx * 0.1 }}
                              className="h-full bg-linear-to-r from-red-600 to-red-700"
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-2">
                            Target: {goal.target}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Classes Tab */}
              {activeTab === "classes" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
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
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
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
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="p-4 bg-gray-900/50 rounded-lg border border-red-600/10"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-gray-400">
                                {workout.date}
                              </p>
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
              )}

              {/* Programs Tab */}
              {activeTab === "programs" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glassmorphism rounded-xl p-8 border border-red-600/20"
                >
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Joined Programs
                  </h3>
                  {user.joinedPrograms && user.joinedPrograms.length > 0 ? (
                    <div className="space-y-4">
                      {user.joinedPrograms.map((program, idx) => (
                        <motion.div
                          key={program.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="p-4 bg-gray-900/50 rounded-lg border border-red-600/20 flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <FaCheck className="text-green-500 text-xl" />
                            <div>
                              <p className="text-white font-semibold">
                                {program.title}
                              </p>
                              <p className="text-xs text-gray-500">
                                Joined:{" "}
                                {new Date(
                                  program.joinedAt
                                ).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <Link href="/programs">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              className="px-4 py-2 text-red-600 font-semibold hover:text-red-400"
                            >
                              View Programs
                            </motion.button>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center">
                      <p className="text-gray-400 mb-4">
                        You haven't joined any programs yet
                      </p>
                      <Link href="/programs">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          className="px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700"
                        >
                          Explore Programs
                        </motion.button>
                      </Link>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Trainers Tab */}
              {activeTab === "trainers" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glassmorphism rounded-xl p-8 border border-red-600/20"
                >
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Assigned Trainers
                  </h3>
                  {user.assignedTrainers && user.assignedTrainers.length > 0 ? (
                    <div className="space-y-4">
                      {user.assignedTrainers.map((trainer, idx) => (
                        <motion.div
                          key={trainer.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="p-4 bg-gray-900/50 rounded-lg border border-red-600/20 flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <FaCheck className="text-green-500 text-xl" />
                            <div>
                              <p className="text-white font-semibold">
                                {trainer.name}
                              </p>
                              <p className="text-xs text-gray-500">
                                Hired:{" "}
                                {new Date(trainer.hiredAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <Link href="/trainers">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              className="px-4 py-2 text-red-600 font-semibold hover:text-red-400"
                            >
                              View Trainers
                            </motion.button>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center">
                      <p className="text-gray-400 mb-4">
                        You haven't hired any trainers yet
                      </p>
                      <Link href="/trainers">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          className="px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700"
                        >
                          View Trainers
                        </motion.button>
                      </Link>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Membership Tab */}
              {activeTab === "membership" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glassmorphism rounded-xl p-8 border border-red-600/20"
                >
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Membership Status
                  </h3>
                  {user.membership ? (
                    <div className="space-y-6">
                      <div className="p-6 bg-linear-to-br from-red-600/20 to-red-700/10 rounded-lg border-2 border-red-600">
                        <div className="flex items-center gap-3 mb-4">
                          <FaCrown className="text-3xl text-yellow-500" />
                          <div>
                            <p className="text-gray-300 text-sm">
                              Current Plan
                            </p>
                            <p className="text-3xl font-bold text-white">
                              {user.membership.plan}
                            </p>
                          </div>
                        </div>
                        <p className="text-gray-300 mb-4">
                          Price:{" "}
                          <span className="text-red-400 font-bold">
                            {user.membership.price}
                          </span>
                        </p>
                        <p className="text-xs text-gray-500 mb-6">
                          Subscribed:{" "}
                          {new Date(
                            user.membership.subscribedAt
                          ).toLocaleDateString()}
                        </p>
                        <Link href="/membership">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            className="px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 mr-3"
                          >
                            Change Plan
                          </motion.button>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="p-8 text-center">
                      <p className="text-gray-400 mb-4">
                        You don't have an active membership
                      </p>
                      <Link href="/membership">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          className="px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700"
                        >
                          Choose Membership
                        </motion.button>
                      </Link>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
