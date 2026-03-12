"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaClock, FaMapLocationDot, FaUser, FaCheck } from "react-icons/fa6";
import { useState } from "react";

export default function ClassesPage() {
  const [selectedDay, setSelectedDay] = useState(0);
  const [bookedClasses, setBookedClasses] = useState([]);

  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const classSchedule = {
    Monday: [
      {
        time: "6:00 AM",
        name: "Morning Yoga",
        trainer: "Jordan Blake",
        capacity: "20/20",
        level: "Beginner",
        duration: "60 min",
      },
      {
        time: "7:30 AM",
        name: "Strength Training",
        trainer: "Marcus Stone",
        capacity: "15/15",
        level: "Intermediate",
        duration: "90 min",
      },
      {
        time: "12:00 PM",
        name: "HIIT Blast",
        trainer: "Alex Rivera",
        capacity: "18/20",
        level: "Advanced",
        duration: "45 min",
      },
      {
        time: "5:00 PM",
        name: "CrossFit",
        trainer: "Chris Power",
        capacity: "12/15",
        level: "Advanced",
        duration: "60 min",
      },
      {
        time: "6:30 PM",
        name: "Yoga Flow",
        trainer: "Jordan Blake",
        capacity: "20/20",
        level: "Beginner",
        duration: "60 min",
      },
    ],
    Tuesday: [
      {
        time: "6:00 AM",
        name: "Cardio Blast",
        trainer: "Alex Rivera",
        capacity: "20/20",
        level: "Intermediate",
        duration: "45 min",
      },
      {
        time: "7:45 AM",
        name: "Bodybuilding",
        trainer: "Chris Power",
        capacity: "10/12",
        level: "Advanced",
        duration: "120 min",
      },
      {
        time: "12:00 PM",
        name: "Pilates",
        trainer: "Jordan Blake",
        capacity: "16/20",
        level: "Beginner",
        duration: "45 min",
      },
      {
        time: "5:30 PM",
        name: "Boxing",
        trainer: "Marcus Stone",
        capacity: "12/15",
        level: "Intermediate",
        duration: "60 min",
      },
      {
        time: "7:00 PM",
        name: "Flexibility Training",
        trainer: "Jordan Blake",
        capacity: "20/20",
        level: "Beginner",
        duration: "60 min",
      },
    ],
    Wednesday: [
      {
        time: "6:00 AM",
        name: "Morning Yoga",
        trainer: "Jordan Blake",
        capacity: "20/20",
        level: "Beginner",
        duration: "60 min",
      },
      {
        time: "8:00 AM",
        name: "Strength Training",
        trainer: "Marcus Stone",
        capacity: "14/15",
        level: "Intermediate",
        duration: "90 min",
      },
      {
        time: "12:00 PM",
        name: "HIIT Blast",
        trainer: "Alex Rivera",
        capacity: "17/20",
        level: "Advanced",
        duration: "45 min",
      },
      {
        time: "5:00 PM",
        name: "CrossFit",
        trainer: "Chris Power",
        capacity: "15/15",
        level: "Advanced",
        duration: "60 min",
      },
      {
        time: "6:30 PM",
        name: "Spin Class",
        trainer: "Alex Rivera",
        capacity: "25/30",
        level: "Intermediate",
        duration: "45 min",
      },
    ],
    Thursday: [
      {
        time: "6:00 AM",
        name: "Functional Training",
        trainer: "Marcus Stone",
        capacity: "18/20",
        level: "Intermediate",
        duration: "60 min",
      },
      {
        time: "7:30 AM",
        name: "Bodybuilding",
        trainer: "Chris Power",
        capacity: "12/12",
        level: "Advanced",
        duration: "120 min",
      },
      {
        time: "12:00 PM",
        name: "Yoga & Meditation",
        trainer: "Jordan Blake",
        capacity: "20/20",
        level: "Beginner",
        duration: "60 min",
      },
      {
        time: "5:00 PM",
        name: "HIIT Blast",
        trainer: "Alex Rivera",
        capacity: "19/20",
        level: "Advanced",
        duration: "45 min",
      },
      {
        time: "7:00 PM",
        name: "Kickboxing",
        trainer: "Marcus Stone",
        capacity: "14/15",
        level: "Intermediate",
        duration: "60 min",
      },
    ],
    Friday: [
      {
        time: "6:00 AM",
        name: "Morning Yoga",
        trainer: "Jordan Blake",
        capacity: "20/20",
        level: "Beginner",
        duration: "60 min",
      },
      {
        time: "8:00 AM",
        name: "Strength Training",
        trainer: "Marcus Stone",
        capacity: "13/15",
        level: "Intermediate",
        duration: "90 min",
      },
      {
        time: "12:00 PM",
        name: "Fat Burner",
        trainer: "Alex Rivera",
        capacity: "19/20",
        level: "Intermediate",
        duration: "45 min",
      },
      {
        time: "5:30 PM",
        name: "CrossFit",
        trainer: "Chris Power",
        capacity: "10/15",
        level: "Advanced",
        duration: "60 min",
      },
      {
        time: "7:00 PM",
        name: "Zumba",
        trainer: "Alex Rivera",
        capacity: "30/30",
        level: "Beginner",
        duration: "60 min",
      },
    ],
    Saturday: [
      {
        time: "8:00 AM",
        name: "Weekend Warriors Yoga",
        trainer: "Jordan Blake",
        capacity: "20/20",
        level: "Beginner",
        duration: "90 min",
      },
      {
        time: "10:00 AM",
        name: "CrossFit Conditioning",
        trainer: "Chris Power",
        capacity: "12/15",
        level: "Advanced",
        duration: "90 min",
      },
      {
        time: "12:00 PM",
        name: "Group Fitness",
        trainer: "Alex Rivera",
        capacity: "25/30",
        level: "Intermediate",
        duration: "60 min",
      },
      {
        time: "5:00 PM",
        name: "Community Workout",
        trainer: "Marcus Stone",
        capacity: "20/25",
        level: "Intermediate",
        duration: "75 min",
      },
    ],
    Sunday: [
      {
        time: "9:00 AM",
        name: "Relaxing Yoga",
        trainer: "Jordan Blake",
        capacity: "20/20",
        level: "Beginner",
        duration: "90 min",
      },
      {
        time: "11:00 AM",
        name: "Functional Fitness",
        trainer: "Marcus Stone",
        capacity: "18/20",
        level: "Intermediate",
        duration: "60 min",
      },
      {
        time: "5:00 PM",
        name: "Evening Stretching",
        trainer: "Jordan Blake",
        capacity: "20/20",
        level: "Beginner",
        duration: "45 min",
      },
    ],
  };

  const toggleBooking = (className) => {
    if (bookedClasses.includes(className)) {
      setBookedClasses(bookedClasses.filter((c) => c !== className));
    } else {
      setBookedClasses([...bookedClasses, className]);
    }
  };

  const getDifficultyColor = (level) => {
    switch (level) {
      case "Beginner":
        return "bg-green-900/50 text-green-400";
      case "Intermediate":
        return "bg-yellow-900/50 text-yellow-400";
      case "Advanced":
        return "bg-red-900/50 text-red-400";
      default:
        return "bg-gray-900/50 text-gray-400";
    }
  };

  const getLevelTextColor = (level) => {
    switch (level) {
      case "Beginner":
        return "text-green-400";
      case "Intermediate":
        return "text-yellow-400";
      case "Advanced":
        return "text-red-400";
      default:
        return "text-gray-400";
    }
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
            Weekly Class <span className="gradient-text-red">Schedule</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Choose from our diverse selection of premium fitness classes
            available throughout the week
          </p>
        </motion.div>
      </section>

      {/* Schedule Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          {/* Day Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex flex-wrap gap-2 md:gap-4 justify-center mb-12">
              {daysOfWeek.map((day, idx) => (
                <motion.button
                  key={day}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedDay(idx)}
                  className={`px-4 py-3 rounded-lg font-bold transition-all ${
                    selectedDay === idx
                      ? "bg-red-600 text-white shadow-lg shadow-red-600/50"
                      : "bg-gray-900 text-gray-300 hover:bg-gray-800"
                  }`}
                >
                  {day}
                </motion.button>
              ))}
            </div>

            {/* Classes List */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-3xl font-bold text-white mb-6">
                  {daysOfWeek[selectedDay]} Classes
                </h2>

                <div className="space-y-4">
                  {classSchedule[daysOfWeek[selectedDay]].map(
                    (classItem, idx) => {
                      const classKey = `${daysOfWeek[selectedDay]}-${classItem.time}-${classItem.name}`;
                      const isBooked = bookedClasses.includes(classKey);
                      const isFull =
                        classItem.capacity.split("/")[0] ===
                        classItem.capacity.split("/")[1];

                      return (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          whileHover={{ x: 5 }}
                          className={`glassmorphism rounded-xl p-6 border ${
                            isBooked
                              ? "border-red-600 bg-red-600/10"
                              : "border-red-600/20"
                          } hover-glow-red card-hover`}
                        >
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            {/* Left Section */}
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-3">
                                <FaClock className="text-red-600 text-xl" />
                                <h3 className="text-2xl font-bold text-white">
                                  {classItem.time}
                                </h3>
                                <span
                                  className={`text-xs font-bold px-3 py-1 rounded-full ${getDifficultyColor(
                                    classItem.level
                                  )}`}
                                >
                                  {classItem.level}
                                </span>
                              </div>
                              <h4 className="text-xl font-bold text-red-600 mb-2">
                                {classItem.name}
                              </h4>
                              <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                                <div className="flex items-center gap-2">
                                  <FaUser />
                                  <span>{classItem.trainer}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span>Duration: {classItem.duration}</span>
                                </div>
                              </div>
                            </div>

                            {/* Right Section */}
                            <div className="flex flex-col md:flex-row md:items-center gap-4">
                              <div className="text-center">
                                <p className="text-xs text-gray-500 mb-1">
                                  Spots Available
                                </p>
                                <p
                                  className={`text-lg font-bold ${
                                    isFull ? "text-gray-400" : "text-green-400"
                                  }`}
                                >
                                  {parseInt(classItem.capacity.split("/")[1]) -
                                    parseInt(classItem.capacity.split("/")[0])}
                                  /{classItem.capacity.split("/")[1]}
                                </p>
                              </div>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => toggleBooking(classKey)}
                                disabled={isFull && !isBooked}
                                className={`px-6 py-3 font-bold rounded-lg transition-all flex items-center gap-2 ${
                                  isBooked
                                    ? "bg-green-600 text-white hover:bg-green-700"
                                    : isFull
                                    ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                                    : "bg-red-600 text-white hover:bg-red-700"
                                }`}
                              >
                                {isBooked ? (
                                  <>
                                    <FaCheck /> Booked
                                  </>
                                ) : isFull ? (
                                  "Full"
                                ) : (
                                  "Book Now"
                                )}
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    }
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div className="glassmorphism rounded-xl p-8 border border-red-600/20 text-center">
              <div className="text-4xl mb-4 text-red-600">📅</div>
              <h3 className="text-xl font-bold text-white mb-2">
                Book in Advance
              </h3>
              <p className="text-gray-400">
                Reserve your spot up to 7 days in advance
              </p>
            </div>
            <div className="glassmorphism rounded-xl p-8 border border-red-600/20 text-center">
              <div className="text-4xl mb-4 text-red-600">🔄</div>
              <h3 className="text-xl font-bold text-white mb-2">
                Cancel Anytime
              </h3>
              <p className="text-gray-400">
                Cancel bookings up to 2 hours before class
              </p>
            </div>
            <div className="glassmorphism rounded-xl p-8 border border-red-600/20 text-center">
              <div className="text-4xl mb-4 text-red-600">👥</div>
              <h3 className="text-xl font-bold text-white mb-2">
                Limited Capacity
              </h3>
              <p className="text-gray-400">
                Small groups ensure personalized attention
              </p>
            </div>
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
            Ready to Join a Class?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            {bookedClasses.length > 0
              ? `You have ${bookedClasses.length} class(es) booked! See you soon.`
              : "Book your first class today and start your fitness journey"}
          </p>
          <Link href="/membership">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all"
            >
              View Membership Plans
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
