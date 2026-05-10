"use client";

import { memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaClock, FaEye, FaHeart, FaComment } from "react-icons/fa";
import { motion } from "framer-motion";

interface PostCardProps {
  _id: string;
  title: string;
  excerpt: string;
  thumbnail_url?: string;
  thumbnail?: string;
  slug: string;
  category: {
    name: string;
    color: string;
  };
  author: {
    username: string;
    avatar: string;
  };
  readingTime: number;
  views: number;
  likes: number;
  comments_count?: number;
  createdAt: string;
  index?: number;
}

function PostCard({
  _id,
  title,
  excerpt,
  thumbnail_url,
  thumbnail,
  slug,
  category,
  author,
  readingTime,
  views,
  likes,
  comments_count = 0,
  index = 0,
}: PostCardProps) {
  const imageUrl = thumbnail_url || thumbnail;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="glass-card rounded-xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-md transition-all"
    >
      <Link href={`/post/${slug}`}>
        <div className="relative h-48 overflow-hidden bg-gray-200 dark:bg-gray-700">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-sage-light to-sage-lightest flex items-center justify-center">
              <span className="text-gray-400">No Image</span>
            </div>
          )}
          <div
            className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-md"
            style={{ backgroundColor: category?.color || "#778873" }}
          >
            {category?.name || "Uncategorized"}
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold mb-2 group-hover:text-sage transition-colors line-clamp-2 leading-tight">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {excerpt}
          </p>

          <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
            <div className="flex items-center gap-4 flex-wrap">
              {readingTime > 0 && (
                <span className="flex items-center gap-1">
                  <FaClock className="w-3 h-3" /> {readingTime}m
                </span>
              )}
              {views > 0 && (
                <span className="flex items-center gap-1">
                  <FaEye className="w-3 h-3" /> {views}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-sage-lightest">
            <div className="flex items-center gap-3">
              {likes > 0 && (
                <span className="flex items-center gap-1 text-xs">
                  <FaHeart className="w-3 h-3 text-red-500" /> {likes}
                </span>
              )}
              {comments_count > 0 && (
                <span className="flex items-center gap-1 text-xs">
                  <FaComment className="w-3 h-3" /> {comments_count}
                </span>
              )}
            </div>
            <span className="text-xs font-semibold text-sage">
              by {author?.username || "Anonymous"}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default memo(PostCard);
