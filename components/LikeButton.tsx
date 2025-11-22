"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface LikeButtonProps {
  postId: string;
  initialLikes: number;
}

export default function LikeButton({ postId, initialLikes }: LikeButtonProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session?.user) {
      checkLikeStatus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, postId]);

  const checkLikeStatus = async () => {
    try {
      const res = await fetch(`/api/likes?postId=${postId}`);
      const data = await res.json();
      setIsLiked(data.liked);
    } catch (error) {
      console.error("Failed to check like status:", error);
    }
  };

  const handleLike = async () => {
    if (!session?.user) {
      toast.error("Please login to like posts");
      router.push("/login");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/likes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId }),
      });

      const data = await res.json();

      if (res.ok) {
        setIsLiked(data.liked);
        setLikes((prev) => (data.liked ? prev + 1 : prev - 1));
        toast.success(data.message);
      } else {
        toast.error(data.error || "Failed to like post");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleLike}
      disabled={loading}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
        isLiked
          ? "bg-rose-500 text-white"
          : "bg-sage-100 dark:bg-sage-900 text-sage-700 dark:text-sage-300 hover:bg-sage-200 dark:hover:bg-sage-800"
      }`}
    >
      <motion.div
        animate={isLiked ? { scale: [1, 1.3, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        <FaHeart />
      </motion.div>
      <span>{likes}</span>
    </motion.button>
  );
}
