"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaHeart, FaEye, FaClock } from "react-icons/fa";

interface PostCardProps {
  post: any;
  index: number;
}

export default function AnimatedPostCard({ post, index }: PostCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group"
    >
      <Link href={`/post/${post.slug}`}>
        <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg border border-sage-200 dark:border-sage-800 hover:shadow-2xl transition-shadow duration-300">
          {/* Image */}
          <div className="relative h-56 overflow-hidden">
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.4 }}
            >
              <Image
                src={post.thumbnail}
                alt={post.title}
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Category Badge */}
            {post.category && (
              <motion.div
                initial={{ x: -100 }}
                animate={{ x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="absolute top-4 left-4 px-3 py-1 rounded-full text-white text-sm font-semibold"
                style={{ backgroundColor: post.category.color || "#778873" }}
              >
                {post.category.name}
              </motion.div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            <motion.h3 className="text-xl font-bold text-sage-800 dark:text-sage-100 mb-3 line-clamp-2 group-hover:text-sage-600 dark:group-hover:text-sage-400 transition-colors">
              {post.title}
            </motion.h3>

            <p className="text-sage-600 dark:text-sage-400 text-sm mb-4 line-clamp-2">
              {post.excerpt}
            </p>

            {/* Meta Info */}
            <div className="flex items-center justify-between text-sm text-sage-500 dark:text-sage-500">
              <div className="flex items-center gap-4">
                <motion.span
                  whileHover={{ scale: 1.1 }}
                  className="flex items-center gap-1"
                >
                  <FaHeart className="text-rose-500" />
                  {post.likes || 0}
                </motion.span>
                <motion.span
                  whileHover={{ scale: 1.1 }}
                  className="flex items-center gap-1"
                >
                  <FaEye />
                  {post.views || 0}
                </motion.span>
              </div>
              <span className="flex items-center gap-1">
                <FaClock />
                {post.readingTime || 5} min
              </span>
            </div>

            {/* Author */}
            {post.author && (
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-sage-200 dark:border-sage-800">
                <div className="w-8 h-8 rounded-full bg-sage-200 dark:bg-sage-800 flex items-center justify-center text-sm font-bold">
                  {post.author.username?.charAt(0).toUpperCase() || "A"}
                </div>
                <span className="text-sm text-sage-600 dark:text-sage-400">
                  {post.author.username}
                </span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
