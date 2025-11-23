"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaBlog, FaRocket, FaHeart, FaUsers } from "react-icons/fa";

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-sage-500 to-sage-700 rounded-full mb-6"
            >
              <FaBlog className="text-3xl sm:text-4xl text-white" />
            </motion.div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-gradient">
              About TrendingBlog
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Your modern platform for sharing ideas, stories, and knowledge
              with the world
            </p>
          </div>

          {/* Mission Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl mb-8 sm:mb-12 border border-sage-200 dark:border-sage-700"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-sage-800 dark:text-sage-100">
              Our Mission
            </h2>
            <p className="text-base sm:text-lg text-sage-700 dark:text-sage-300 leading-relaxed mb-4">
              TrendingBlog is dedicated to providing a beautiful, modern, and
              user-friendly platform for writers, creators, and readers to
              connect and share their passions.
            </p>
            <p className="text-base sm:text-lg text-sage-700 dark:text-sage-300 leading-relaxed">
              We believe in the power of storytelling and the importance of
              creating a space where everyone can express themselves freely and
              discover amazing content.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-sage-50 to-sage-100 dark:from-sage-900/20 dark:to-sage-800/20 rounded-2xl p-6 sm:p-8 border border-sage-200 dark:border-sage-700"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-sage-600 rounded-xl flex items-center justify-center mb-4">
                <FaRocket className="text-2xl sm:text-3xl text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 text-sage-800 dark:text-sage-100">
                Modern Design
              </h3>
              <p className="text-sm sm:text-base text-sage-700 dark:text-sage-300">
                Built with the latest technologies including Next.js 15,
                TypeScript, and TailwindCSS for a fast and beautiful experience.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-sage-50 to-sage-100 dark:from-sage-900/20 dark:to-sage-800/20 rounded-2xl p-6 sm:p-8 border border-sage-200 dark:border-sage-700"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-sage-600 rounded-xl flex items-center justify-center mb-4">
                <FaHeart className="text-2xl sm:text-3xl text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 text-sage-800 dark:text-sage-100">
                Community First
              </h3>
              <p className="text-sm sm:text-base text-sage-700 dark:text-sage-300">
                Engage with authors, comment on posts, and build meaningful
                connections with like-minded individuals.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-br from-sage-50 to-sage-100 dark:from-sage-900/20 dark:to-sage-800/20 rounded-2xl p-6 sm:p-8 border border-sage-200 dark:border-sage-700"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-sage-600 rounded-xl flex items-center justify-center mb-4">
                <FaUsers className="text-2xl sm:text-3xl text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 text-sage-800 dark:text-sage-100">
                For Everyone
              </h3>
              <p className="text-sm sm:text-base text-sage-700 dark:text-sage-300">
                Whether you&apos;re a professional writer or just starting out,
                TrendingBlog provides the tools you need to succeed.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-gradient-to-br from-sage-50 to-sage-100 dark:from-sage-900/20 dark:to-sage-800/20 rounded-2xl p-6 sm:p-8 border border-sage-200 dark:border-sage-700"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-sage-600 rounded-xl flex items-center justify-center mb-4">
                <FaBlog className="text-2xl sm:text-3xl text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 text-sage-800 dark:text-sage-100">
                Rich Features
              </h3>
              <p className="text-sm sm:text-base text-sage-700 dark:text-sage-300">
                From rich text editing to analytics, we provide everything you
                need to create and manage amazing content.
              </p>
            </motion.div>
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-r from-sage-600 to-sage-700 rounded-2xl p-8 sm:p-10 lg:p-12 text-center text-white shadow-2xl"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">
              Join Our Community Today
            </h2>
            <p className="text-base sm:text-lg mb-6 sm:mb-8 opacity-90 max-w-2xl mx-auto">
              Start sharing your stories, connect with readers, and be part of
              something amazing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-sage-700 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all w-full sm:w-auto text-sm sm:text-base"
                >
                  Get Started
                </motion.button>
              </Link>
              <Link href="/search">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-all w-full sm:w-auto text-sm sm:text-base"
                >
                  Explore Posts
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
