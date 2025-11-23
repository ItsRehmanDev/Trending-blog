"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaHeart, FaComment, FaFileAlt, FaCalendar } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/LoadingSpinner";

interface DashboardStats {
  totalPosts: number;
  totalLikes: number;
  totalComments: number;
  joinedDate: string;
  posts: any[];
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }

    if (
      status === "authenticated" &&
      (session?.user as any)?.role === "admin"
    ) {
      router.push("/admin");
      return;
    }

    if (status === "authenticated") {
      fetchDashboardData();
    }
  }, [status, session, router]);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch("/api/user/dashboard");
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || status === "loading") {
    return <LoadingSpinner message="Loading your dashboard..." />;
  }

  if (!session || !stats) return null;

  const user = session.user as any;

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          {/* Profile Header */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 border border-sage-200 dark:border-sage-800">
            <div className="flex items-center gap-6">
              <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-sage-500">
                <Image
                  src={
                    user.avatar ||
                    `https://ui-avatars.com/api/?name=${user.name}&background=778873&color=fff`
                  }
                  alt={user.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-sage-800 dark:text-sage-100">
                  {user.name}
                </h1>
                <p className="text-sage-600 dark:text-sage-400 mt-1">
                  {user.email}
                </p>
                <div className="flex items-center gap-2 mt-3 text-sm text-sage-600 dark:text-sage-400">
                  <FaCalendar />
                  <span>
                    Joined {new Date(stats.joinedDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <Link href="/create-post">
                <Button className="bg-sage-600 hover:bg-sage-700 text-white">
                  Create New Post
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white text-sm font-semibold">
                    Total Posts
                  </p>
                  <p className="text-4xl font-bold mt-2">{stats.totalPosts}</p>
                </div>
                <FaFileAlt className="text-5xl opacity-40" />
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl p-6 text-white shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-rose-100 text-sm">Total Likes</p>
                  <p className="text-4xl font-bold mt-2">{stats.totalLikes}</p>
                </div>
                <FaHeart className="text-5xl opacity-50" />
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Comments</p>
                  <p className="text-4xl font-bold mt-2">
                    {stats.totalComments}
                  </p>
                </div>
                <FaComment className="text-5xl opacity-50" />
              </div>
            </motion.div>
          </div>

          {/* User Posts */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-sage-800 dark:text-sage-100 mb-6">
              My Posts
            </h2>
            {stats.posts.length === 0 ? (
              <div className="bg-white dark:bg-gray-900 rounded-xl p-12 text-center border border-sage-200 dark:border-sage-800">
                <p className="text-sage-600 dark:text-sage-400">
                  You haven&apos;t created any posts yet.
                </p>
                <Link href="/create-post">
                  <Button className="mt-4 bg-sage-600 hover:bg-sage-700 text-white">
                    Create Your First Post
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stats.posts.map((post: any) => (
                  <motion.div
                    key={post._id}
                    whileHover={{ y: -5 }}
                    className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-sage-200 dark:border-sage-800"
                  >
                    <div className="relative h-48">
                      <Image
                        src={post.thumbnail}
                        alt={post.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-lg text-sage-800 dark:text-sage-100 mb-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-sage-600 dark:text-sage-400 mb-4">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm text-sage-600 dark:text-sage-400">
                        <div className="flex gap-4">
                          <span className="flex items-center gap-1">
                            <FaHeart /> {post.likes}
                          </span>
                          <span className="flex items-center gap-1">
                            <FaComment /> {post.commentCount || 0}
                          </span>
                        </div>
                        <Link
                          href={`/post/${post.slug}`}
                          className="text-sage-700 dark:text-sage-300 hover:underline"
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
