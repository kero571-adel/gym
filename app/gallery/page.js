"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FaMagnifyingGlass, FaX } from "react-icons/fa6";

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      id: 1,
      title: "Strength Training",
      category: "Training",
      image:
        "/gallery/A_muscular_athlete_performing_heavy_strength_train_delpmaspu.png",
    },
    {
      id: 2,
      title: "CrossFit Session",
      category: "CrossFit",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop",
    },
    {
      id: 3,
      title: "HIIT Training",
      category: "Cardio",
      image: "/gallery/Athlete_performing_hiit_workout_ab4361b90a.jpeg",
    },
    {
      id: 4,
      title: "Yoga Class",
      category: "Yoga",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop",
    },
    {
      id: 5,
      title: "Bodybuilding",
      category: "Training",
      image:
        "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&h=500&fit=crop",
    },
    {
      id: 6,
      title: "Group Class",
      category: "Classes",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop",
    },
    {
      id: 7,
      title: "Transformation",
      category: "Results",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop",
    },
    {
      id: 8,
      title: "Boxing",
      category: "Combat",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=500&fit=crop",
    },
    {
      id: 9,
      title: "Gym Equipment",
      category: "Facility",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop",
    },
  ];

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
            Gym <span className="gradient-text-red">Gallery</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            See our state-of-the-art facilities and member transformations
          </p>
        </motion.div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((img, idx) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedImage(img)}
                className="relative overflow-hidden rounded-xl h-64 cursor-pointer group"
              >
                <img
                  src={img.image}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-all" />
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <FaMagnifyingGlass className="text-4xl text-red-600 mb-2" />
                  <p className="text-white font-bold text-center">
                    {img.title}
                  </p>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="text-xs font-bold px-3 py-1 bg-red-600/80 text-white rounded-full">
                    {img.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-all z-10"
            >
              <FaX size={20} />
            </motion.button>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-auto rounded-xl"
            />
            <div className="mt-4 text-center">
              <h3 className="text-2xl font-bold text-white">
                {selectedImage.title}
              </h3>
              <p className="text-gray-400 mt-2">{selectedImage.category}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
