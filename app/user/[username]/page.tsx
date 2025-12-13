"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  FaHeart,
  FaComment,
  FaFileAlt,
  FaCalendar,
  FaPlus,
} from "react-icons/fa";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/LoadingSpinner";

interface UserProfile {
  username: string;
  avatar: string;
  bio: string;
  createdAt: string;
  totalPosts: number;
  totalLikes: number;
  totalComments: number;
  posts: any[];
}

export default function UserProfilePage() {
  const params = useParams();
  const username = params.username as string;
  const { data: session } = useSession();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const isOwnProfile = session?.user?.name === username;

  useEffect(() => {
    if (username) {
      fetchProfile();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username]);

  const fetchProfile = async () => {
    try {
      const res = await fetch(`/api/user/profile/${username}`);
      if (!res.ok) {
        if (res.status === 404) {
          setProfile(null);
          setLoading(false);
          return;
        }
        throw new Error("Failed to fetch profile");
      }
      const data = await res.json();
      setProfile(data);
    } catch (error) {
      console.error("Failed to fetch profile:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading profile..." />;
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-sage-800 dark:text-sage-100">
            User not found
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Profile Header */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 border border-sage-200 dark:border-sage-800 mb-12">
            <div className="flex items-start gap-6">
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-sage-500">
                <Image
                  src={
                    profile.avatar ||
                    `https://ui-avatars.com/api/?name=${profile.username}&background=778873&color=fff`
                  }
                  alt={profile.username}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-sage-800 dark:text-sage-100">
                  {profile.username}
                </h1>
                {profile.bio && (
                  <p className="text-sage-600 dark:text-sage-400 mt-3 text-lg">
                    {profile.bio}
                  </p>
                )}
                <div className="flex items-center gap-2 mt-4 text-sm text-sage-600 dark:text-sage-400">
                  <FaCalendar />
                  <span>
                    Member since{" "}
                    {new Date(profile.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              {isOwnProfile && (
                <Link href="/create-post">
                  <Button className="bg-gradient-to-r from-sage-600 to-sage-700 hover:from-sage-700 hover:to-sage-800 text-white shadow-lg flex items-center gap-2">
                    <FaPlus /> Create Post
                  </Button>
                </Link>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-8">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-sage-500 to-sage-600 rounded-xl p-6 text-white shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sage-100 text-sm">Total Posts</p>
                    <p className="text-4xl font-bold mt-2">
                      {profile.totalPosts}
                    </p>
                  </div>
                  <FaFileAlt className="text-5xl opacity-50" />
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl p-6 text-white shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-rose-100 text-sm">Likes Received</p>
                    <p className="text-4xl font-bold mt-2">
                      {profile.totalLikes}
                    </p>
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
                    <p className="text-blue-100 text-sm">Comments Received</p>
                    <p className="text-4xl font-bold mt-2">
                      {profile.totalComments}
                    </p>
                  </div>
                  <FaComment className="text-5xl opacity-50" />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Dashboard Section - Only visible to profile owner */}
          {isOwnProfile && (
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 border border-sage-200 dark:border-sage-800 mb-12">
              <h2 className="text-2xl font-bold text-sage-800 dark:text-sage-100 mb-6">
                Quick Actions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/create-post">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-sage-500 to-sage-600 rounded-xl p-6 text-white cursor-pointer shadow-lg"
                  >
                    <FaPlus className="text-3xl mb-3" />
                    <h3 className="font-bold text-lg">Create New Post</h3>
                    <p className="text-sage-100 text-sm mt-2">
                      Write and publish a new blog post
                    </p>
                  </motion.div>
                </Link>

                <Link href="/dashboard">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white cursor-pointer shadow-lg"
                  >
                    <FaFileAlt className="text-3xl mb-3" />
                    <h3 className="font-bold text-lg">Dashboard</h3>
                    <p className="text-blue-100 text-sm mt-2">
                      Manage all your posts and content
                    </p>
                  </motion.div>
                </Link>

                <Link href="/search">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white cursor-pointer shadow-lg"
                  >
                    <FaHeart className="text-3xl mb-3" />
                    <h3 className="font-bold text-lg">Explore Posts</h3>
                    <p className="text-purple-100 text-sm mt-2">
                      Discover and read other posts
                    </p>
                  </motion.div>
                </Link>
              </div>
            </div>
          )}

          {/* User Posts */}
          <div>
            <h2 className="text-2xl font-bold text-sage-800 dark:text-sage-100 mb-6">
              Posts by {profile.username}
            </h2>
            {profile.posts.length === 0 ? (
              <div className="bg-white dark:bg-gray-900 rounded-xl p-12 text-center border border-sage-200 dark:border-sage-800">
                <p className="text-sage-600 dark:text-sage-400">
                  No posts yet.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {profile.posts.map((post: any) => (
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
                          <span>👁 {post.views}</span>
                        </div>
                        <Link
                          href={`/post/${post.slug}`}
                          className="text-sage-700 dark:text-sage-300 hover:underline"
                        >
                          Read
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
