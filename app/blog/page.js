"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaClock, FaUser, FaArrowRight, FaXmark } from "react-icons/fa6";

export default function BlogPage() {
  const [selectedPost, setSelectedPost] = useState(null);

  const blogPosts = [
    {
      id: 1,
      title: "The Science Behind Progressive Overload",
      excerpt:
        "Learn how progressive overload is the key to continuous muscle growth and strength development.",
      content:
        "Progressive overload is one of the most important principles in strength training. By consistently increasing the demands placed on your muscles, you force them to adapt and grow stronger. This can be achieved through increasing weight, reps, sets, or decreasing rest periods. Progressive overload works by creating microtrauma in muscle fibers, which then repair and grow back stronger. This is the fundamental mechanism of muscle adaptation. Without progressive overload, your muscles plateau and stop growing. To implement progressive overload, you can: increase the weight lifted, add more repetitions or sets, decrease rest periods between sets, improve exercise form and range of motion, or try more challenging variations. Tracking your workouts is crucial to ensure you're consistently progressing and challenging yourself. Remember, consistency and patience are key. Most people see noticeable results within 4-6 weeks of following a progressive overload program.",
      author: "Marcus Stone",
      date: "March 5, 2026",
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
      category: "Training",
    },
    {
      id: 2,
      title: "Nutrition Tips for Maximum Muscle Growth",
      excerpt:
        "Discover the essential nutrition strategies to support your muscle-building goals.",
      content:
        "Proper nutrition is crucial for muscle growth. You need sufficient protein intake, adequate calories, and the right micronutrients to support your training. Learn about macronutrient ratios, meal timing, and supplement strategies. Protein is essential for muscle repair and growth, with most experts recommending 0.7-1g of protein per pound of body weight daily. Carbohydrates provide energy for intense workouts, while fats support hormone production. Meal timing also matters - consuming protein and carbs within a few hours post-workout can enhance recovery. Stay hydrated, as water is vital for nutrient transport and muscle function. Consider tracking your food intake using apps to ensure you're hitting your macro targets. Don't neglect micronutrients like vitamins and minerals, which support overall performance and recovery. Many athletes benefit from supplementing with creatine, omega-3s, and a quality multivitamin. Remember, nutrition is a long-term commitment, not a quick fix.",
      author: "Emma Johnson",
      date: "March 3, 2026",
      readTime: "7 min read",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop",
      category: "Nutrition",
    },
    {
      id: 3,
      title: "HIIT vs Steady-State Cardio: Which is Better?",
      excerpt:
        "Compare high-intensity interval training and steady-state cardio to find the best approach for your goals.",
      content:
        "Both HIIT and steady-state cardio have their benefits. HIIT is time-efficient and boosts metabolism, while steady-state cardio is sustainable and great for fat loss. The best choice depends on your goals, fitness level, and preferences. HIIT involves short bursts of intense effort followed by recovery periods, making it ideal for those with limited time. It elevates heart rate quickly and maintains elevated metabolism post-workout (afterburn effect). However, HIIT is demanding on the central nervous system and requires adequate recovery. Steady-state cardio, such as jogging or cycling at a moderate pace, is more sustainable and easier to recover from. It's excellent for building aerobic capacity and can be performed daily. For optimal results, consider combining both approaches: use HIIT for efficiency 2-3 times per week, and steady-state cardio on other days. Always warm up properly before HIIT and listen to your body to prevent overtraining.",
      author: "Alex Rivera",
      date: "February 28, 2026",
      readTime: "6 min read",
      image:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop",
      category: "Cardio",
    },
    {
      id: 4,
      title: "The Importance of Recovery and Rest Days",
      excerpt:
        "Understand why recovery is just as important as training for achieving your fitness goals.",
      content:
        "Recovery is when your body actually grows and adapts to training stress. Rest days, sleep quality, and active recovery are essential components of any fitness program. Learn recovery strategies used by elite athletes. Sleep is often underestimated but is crucial for muscle repair and hormonal balance. Aim for 7-9 hours of quality sleep per night. Active recovery, such as light stretching, yoga, or low-intensity walks, promotes blood flow and aids recovery without adding significant stress. Foam rolling and massage can relieve muscle tension and improve flexibility. Nutrition during recovery is equally important - ensure adequate protein and carbs to replenish glycogen stores. Mental recovery is also vital; taking time away from intense training reduces burnout and keeps motivation high. Rest days don't mean doing nothing; they mean doing less demanding activities. Track how you feel and adjust your training intensity accordingly. Remember, overtraining leads to injuries and plateaus, while proper recovery leads to consistent progress.",
      author: "Jordan Blake",
      date: "February 25, 2026",
      readTime: "5 min read",
      image: "/blog/Athlete_stretching_on_yoga_mat_adca04d212.jpeg",
      category: "Recovery",
    },
    {
      id: 5,
      title: "CrossFit Basics: Getting Started in 2026",
      excerpt:
        "A beginner's guide to CrossFit training and how to start your journey safely.",
      content:
        "CrossFit combines elements of weightlifting, gymnastics, and metabolic conditioning. If you're new to CrossFit, start with basics, focus on form, and gradually increase intensity. Our coaches can help you scale workouts appropriately. CrossFit's diverse nature challenges different aspects of fitness: strength, endurance, flexibility, and coordination. The community aspect is also a major benefit, providing motivation and accountability. Before starting, master foundational movements like squats, deadlifts, and pull-ups with proper form. Never sacrifice form for speed or weight. Always tell your coach about injuries or limitations so they can modify workouts accordingly. Start with lighter loads and fewer reps to build a solid foundation. The workout of the day (WOD) is the heart of CrossFit - it's a varied, high-intensity session that changes daily. Consistency is more important than intensity when you're starting out. With dedication and proper coaching, most beginners see significant improvements in strength and conditioning within 4-8 weeks.",
      author: "Chris Power",
      date: "February 22, 2026",
      readTime: "8 min read",
      image:
        "/blog/A_beginner_athlete_learning_crossfit_training_with_621daeee0f.jpeg",
      category: "CrossFit",
    },
    {
      id: 6,
      title: "Mental Fitness: The Often-Forgotten Component",
      excerpt:
        "Explore how mental health and mindfulness are crucial to long-term fitness success.",
      content:
        "Physical training is important, but mental fitness is equally crucial. Stress management, goal-setting, visualization, and mindfulness practices can significantly improve your training results and overall well-being. Mental fitness includes resilience, focus, and the ability to overcome obstacles. Stress negatively impacts recovery and can lead to cortisol imbalances that hinder fat loss and muscle gain. Meditation and mindfulness practices reduce stress and improve focus during workouts. Set clear, specific goals (SMART goals) to maintain direction and motivation. Visualization techniques help prepare mentally for challenging workouts or competitions. Develop a growth mindset - view challenges as opportunities to improve rather than threats. Positive self-talk and affirmations can boost confidence and performance. Keep a training journal to track not just physical progress but mental state and mood. Social support and community (like our gym) play vital roles in mental fitness. Remember, a strong mind leads to a strong body. Invest in your mental health as much as you do in your physical training.",
      author: "Jordan Blake",
      date: "February 20, 2026",
      readTime: "6 min read",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop",
      category: "Wellness",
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
            Fitness <span className="gradient-text-red">Blog</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Expert tips, training advice, and fitness insights from our
            professional trainers
          </p>
        </motion.div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {blogPosts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group card-hover"
              >
                <div className="glassmorphism rounded-xl overflow-hidden border border-red-600/20 h-full flex flex-col">
                  {/* Image */}
                  <div className="relative overflow-hidden h-64">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="text-xs font-bold px-3 py-1 bg-red-600/80 text-white rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 grow flex flex-col">
                    <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 grow">
                      {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 border-t border-red-600/20 pt-4">
                      <div className="flex items-center gap-1">
                        <FaUser size={12} />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <FaClock size={12} />
                        {post.date}
                      </div>
                      <span className="ml-auto text-red-600">
                        {post.readTime}
                      </span>
                    </div>

                    {/* Read More */}
                    <motion.button
                      whileHover={{ gap: "12px" }}
                      onClick={() => setSelectedPost(post)}
                      className="flex items-center gap-2 text-red-600 font-bold hover:text-red-400 transition-colors"
                    >
                      Read More <FaArrowRight />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Article Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-gray-900 rounded-xl border border-red-600/30 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="h-64 overflow-hidden">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedPost(null)}
                  className="absolute top-4 right-4 bg-red-600 hover:bg-red-700 p-2 rounded-full text-white transition-colors"
                >
                  <FaXmark size={20} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-bold px-3 py-1 bg-red-600/80 text-white rounded-full">
                    {selectedPost.category}
                  </span>
                </div>

                <h1 className="text-4xl font-black text-white mb-4">
                  {selectedPost.title}
                </h1>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 mb-8 pb-8 border-b border-red-600/20">
                  <div className="flex items-center gap-2">
                    <FaUser size={14} />
                    <span>{selectedPost.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaClock size={14} />
                    <span>{selectedPost.date}</span>
                  </div>
                  <span className="text-red-600 font-bold">
                    {selectedPost.readTime}
                  </span>
                </div>

                {/* Full Content */}
                <div className="text-gray-300 leading-relaxed space-y-4">
                  <p>{selectedPost.content}</p>
                </div>

                {/* Close Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedPost(null)}
                  className="mt-8 px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors w-full"
                >
                  Close Article
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
