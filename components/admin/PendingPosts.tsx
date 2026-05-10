"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaCheck, FaTimes, FaClock, FaUser } from "react-icons/fa";
import { toast } from "react-hot-toast";

interface PendingPost {
  _id: string;
  title: string;
  excerpt: string;
  thumbnail: string;
  author: {
    username: string;
    email: string;
    avatar: string;
  };
  category: {
    name: string;
    color: string;
  };
  createdAt: string;
  status: string;
}

export default function PendingPosts() {
  const [posts, setPosts] = useState<PendingPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPendingPosts();
  }, []);

  const fetchPendingPosts = async () => {
    try {
      setError(null);
      const res = await fetch("/api/admin/posts/pending");
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to load pending posts");
        setPosts([]);
      } else {
        setPosts(data.posts || []);
      }
    } catch (error) {
      console.error("Failed to fetch pending posts:", error);
      setError("Failed to load pending posts");
      toast.error("Failed to load pending posts");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (postId: string) => {
    try {
      const res = await fetch("/api/admin/posts/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ postId, action: "approve" }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Post approved successfully!");
        fetchPendingPosts();
      } else {
        toast.error(data.error || "Failed to approve post");
      }
    } catch (error: any) {
      console.error("Approve error:", error);
      toast.error(error.message || "An error occurred");
    }
  };

  const handleDecline = async (postId: string) => {
    const reason =
      prompt("Add a rejection reason (visible to author):", "Needs improvements") ||
      "Not specified";
    try {
      const res = await fetch("/api/admin/posts/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ postId, action: "decline", reason }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Post declined");
        fetchPendingPosts();
      } else {
        toast.error(data.error || "Failed to decline post");
      }
    } catch (error: any) {
      console.error("Decline error:", error);
      toast.error(error.message || "An error occurred");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">⚠️</div>
        <h3 className="text-2xl font-bold text-red-600 mb-2">Error</h3>
        <p className="text-gray-600 dark:text-gray-400">{error}</p>
        <button
          onClick={() => fetchPendingPosts()}
          className="mt-4 px-6 py-2 bg-sage text-white rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-20">
        <FaClock className="text-6xl text-sage-500 dark:text-sage-400 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-sage-800 dark:text-white mb-2">
          No Pending Posts
        </h3>
        <p className="text-sage-600 dark:text-sage-300">
          All posts have been reviewed!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-sage-800 dark:text-white">
          Pending Approval ({posts.length})
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {posts.map((post) => (
          <motion.div
            key={post._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border-2 border-yellow-400"
          >
            <div className="flex flex-col md:flex-row">
              {/* Thumbnail */}
              <div className="relative w-full md:w-64 h-48">
                <Image
                  src={post.thumbnail}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-2 right-2 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <FaClock /> Pending
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-sage-800 dark:text-sage-100 mb-2">
                      {post.title}
                    </h3>
                    <div
                      className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3"
                      style={{
                        backgroundColor: post.category.color,
                        color: "white",
                      }}
                    >
                      {post.category.name}
                    </div>
                  </div>
                </div>

                <p className="text-sage-600 dark:text-sage-400 mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-4 mb-4 text-sm text-sage-700 dark:text-sage-300">
                  <div className="flex items-center gap-2">
                    {post.author.avatar ? (
                      <Image
                        src={post.author.avatar}
                        alt={post.author.username}
                        width={24}
                        height={24}
                        className="rounded-full"
                      />
                    ) : (
                      <FaUser />
                    )}
                    <span>{post.author.username}</span>
                  </div>
                  <span>•</span>
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleApprove(post._id)}
                    className="px-6 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold flex items-center gap-2 shadow-lg"
                  >
                    <FaCheck /> Approve
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleDecline(post._id)}
                    className="px-6 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-semibold flex items-center gap-2 shadow-lg"
                  >
                    <FaTimes /> Decline
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
