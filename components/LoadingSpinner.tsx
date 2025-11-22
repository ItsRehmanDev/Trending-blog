"use client";

import { motion } from "framer-motion";

interface LoadingSpinnerProps {
  fullScreen?: boolean;
  message?: string;
  size?: "sm" | "md" | "lg";
}

export default function LoadingSpinner({
  fullScreen = true,
  message = "Loading...",
  size = "md",
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-16 h-16",
    lg: "w-24 h-24",
  };

  const dotSizes = {
    sm: "w-2 h-2",
    md: "w-3 h-3",
    lg: "w-4 h-4",
  };

  const containerClass = fullScreen
    ? "min-h-screen flex items-center justify-center"
    : "flex items-center justify-center p-8";

  return (
    <div className={containerClass}>
      <div className="text-center">
        {/* Animated Logo Spinner */}
        <motion.div
          className={`${sizeClasses[size]} mx-auto mb-6 relative`}
          animate={{ rotate: 360 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="absolute inset-0 rounded-full border-4 border-sage-200 dark:border-sage-800"></div>
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-sage-600 dark:border-t-sage-400"></div>
          <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-sage-400 dark:border-t-sage-600 animate-spin-slow"></div>
        </motion.div>

        {/* Bouncing Dots */}
        <div className="flex items-center justify-center gap-2 mb-4">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className={`${dotSizes[size]} bg-sage-600 dark:bg-sage-400 rounded-full`}
              animate={{
                y: [0, -10, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        {/* Loading Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sage-600 dark:text-sage-400 font-medium"
        >
          {message}
        </motion.p>

        {/* Pulse Effect */}
        <motion.div
          className="mt-6"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-sage-600 to-transparent mx-auto rounded-full"></div>
        </motion.div>
      </div>
    </div>
  );
}

// Skeleton Loader for Cards
export function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-sage-200 dark:border-sage-800 animate-pulse">
      <div className="h-48 bg-sage-200 dark:bg-sage-800"></div>
      <div className="p-6 space-y-3">
        <div className="h-6 bg-sage-200 dark:bg-sage-800 rounded w-3/4"></div>
        <div className="h-4 bg-sage-200 dark:bg-sage-800 rounded w-full"></div>
        <div className="h-4 bg-sage-200 dark:bg-sage-800 rounded w-5/6"></div>
        <div className="flex justify-between pt-2">
          <div className="h-4 bg-sage-200 dark:bg-sage-800 rounded w-20"></div>
          <div className="h-4 bg-sage-200 dark:bg-sage-800 rounded w-16"></div>
        </div>
      </div>
    </div>
  );
}

// Skeleton for Post Content
export function SkeletonPost() {
  return (
    <div className="animate-pulse">
      <div className="h-96 bg-sage-200 dark:bg-sage-800 rounded-xl mb-8"></div>
      <div className="space-y-4">
        <div className="h-8 bg-sage-200 dark:bg-sage-800 rounded w-3/4"></div>
        <div className="h-4 bg-sage-200 dark:bg-sage-800 rounded w-full"></div>
        <div className="h-4 bg-sage-200 dark:bg-sage-800 rounded w-full"></div>
        <div className="h-4 bg-sage-200 dark:bg-sage-800 rounded w-5/6"></div>
        <div className="h-4 bg-sage-200 dark:bg-sage-800 rounded w-full"></div>
        <div className="h-4 bg-sage-200 dark:bg-sage-800 rounded w-4/5"></div>
      </div>
    </div>
  );
}
