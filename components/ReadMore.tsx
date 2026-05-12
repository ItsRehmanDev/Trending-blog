"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import DOMPurify from "isomorphic-dompurify";

interface ReadMoreProps {
  excerpt: string;
  fullContent: string;
  maxLength?: number;
}

export default function ReadMore({
  excerpt,
  fullContent,
  maxLength = 200,
}: ReadMoreProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Check if content needs "Read More"
  const needsReadMore = fullContent.length > maxLength;

  // Truncate excerpt if needed
  const displayExcerpt =
    excerpt.length > maxLength
      ? excerpt.substring(0, maxLength) + "..."
      : excerpt;

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          <motion.div
            key="excerpt"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-sage-600 dark:text-sage-400"
          >
            <p className="mb-3">{displayExcerpt}</p>
            {needsReadMore && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsExpanded(true)}
                className="flex items-center gap-2 text-sage-700 dark:text-sage-300 font-semibold hover:text-sage-900 dark:hover:text-sage-100 transition-colors"
              >
                <span>Read More</span>
                <FaChevronDown className="text-sm" />
              </motion.button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-sage-600 dark:text-sage-400"
          >
            {/* 🛡️ Sentinel: Prevent XSS by sanitizing the full content before setting it via dangerouslySetInnerHTML */}
            <div
              className="prose dark:prose-invert max-w-none mb-3"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(fullContent) }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsExpanded(false)}
              className="flex items-center gap-2 text-sage-700 dark:text-sage-300 font-semibold hover:text-sage-900 dark:hover:text-sage-100 transition-colors"
            >
              <span>Show Less</span>
              <FaChevronUp className="text-sm" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
