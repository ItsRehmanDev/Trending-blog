"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaTrash,
  FaEdit,
  FaEye,
  FaUser,
  FaSearch,
  FaFilter,
} from "react-icons/fa";
import { toast } from "react-hot-toast";
import Link from "next/link";

interface Post {
  _id: string;
  title: string;
  excerpt: string;
  thumbnail: string;
  slug: string;
  author: {
    username: string;
    avatar: string;
  };
  category: {
    name: string;
    color: string;
  };
  createdAt: string;
  status: string;
  views: number;
  likes: number;
}

export default function ManagePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleting, setDeleting] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editStatus, setEditStatus] = useState<"approved" | "pending" | "rejected">("pending");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/posts?limit=200&status=all", {
        credentials: "include",
      });
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (error) {
      console.error("Failed to fetch posts:", error);
      toast.error("Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (postId: string, postTitle: string) => {
    if (!confirm(`Are you sure you want to delete "${postTitle}"?`)) {
      return;
    }

    setDeleting(postId);

    try {
      const res = await fetch(`/api/posts/${postId}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        // Show the exact error message from the server
        toast.error(data.error || "Failed to delete post");
        return;
      }

      toast.success("Post deleted successfully!");
      fetchPosts();
    } catch (error: any) {
      console.error("Delete error:", error);
      toast.error(error.message || "An error occurred while deleting");
    } finally {
      setDeleting(null);
    }
  };

  const handleEdit = (post: Post) => {
    setEditingId(post._id);
    setEditTitle(post.title);
    setEditStatus((post.status as any) || "pending");
  };

  const handleSaveEdit = async (postId: string) => {
    try {
      const res = await fetch(`/api/posts/${postId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ title: editTitle, status: editStatus }),
      });
      if (!res.ok) {
        const data = await res.json();
        toast.error(data.error || "Failed to update post");
        return;
      }
      toast.success("Post updated");
      setEditingId(null);
      fetchPosts();
    } catch (error) {
      toast.error("Failed to update post");
    }
  };

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || post.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sage-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-sage-800 dark:text-white">
            Manage Posts ({filteredPosts.length})
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sage-500" />
            <input
              type="text"
              placeholder="Search posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-sage-300 dark:border-sage-700 rounded-lg bg-white dark:bg-gray-900 text-sage-800 dark:text-sage-100"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <FaFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sage-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="pl-10 pr-8 py-2 border border-sage-300 dark:border-sage-700 rounded-lg bg-white dark:bg-gray-900 text-sage-800 dark:text-sage-100 appearance-none cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Posts List */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-xl">
          <h3 className="text-2xl font-bold text-sage-800 dark:text-white mb-2">
            No Posts Found
          </h3>
          <p className="text-sage-600 dark:text-sage-300">
            {searchTerm
              ? "Try adjusting your search"
              : "Create your first post to get started"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredPosts.map((post) => (
            <motion.div
              key={post._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Thumbnail */}
                <div className="relative w-full sm:w-48 h-32 sm:h-auto flex-shrink-0">
                  <Image
                    src={post.thumbnail}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                  <div
                    className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-semibold ${
                      post.status === "approved"
                        ? "bg-green-500 text-white"
                        : post.status === "pending"
                        ? "bg-yellow-500 text-white"
                        : "bg-red-500 text-white"
                    }`}
                  >
                    {post.status}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-4 sm:p-6">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-sage-800 dark:text-sage-100 mb-2 line-clamp-1">
                        {post.title}
                      </h3>
                      <div
                        className="inline-block px-2 py-1 rounded-full text-xs font-semibold mb-2"
                        style={{
                          backgroundColor: post.category.color,
                          color: "white",
                        }}
                      >
                        {post.category.name}
                      </div>
                    </div>
                  </div>

                  <p className="text-sage-600 dark:text-sage-400 mb-3 text-sm line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center gap-4 mb-4 text-xs sm:text-sm text-sage-700 dark:text-sage-300">
                    <div className="flex items-center gap-2">
                      {post.author.avatar ? (
                        <Image
                          src={post.author.avatar}
                          alt={post.author.username}
                          width={20}
                          height={20}
                          className="rounded-full"
                        />
                      ) : (
                        <FaUser />
                      )}
                      <span>{post.author.username}</span>
                    </div>
                    <span>•</span>
                    <span>
                      <FaEye className="inline mr-1" />
                      {post.views || 0}
                    </span>
                    <span>•</span>
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 flex-wrap">
                    {editingId === post._id ? (
                      <div className="flex flex-col gap-2 w-full">
                        <input
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="w-full border rounded p-2"
                        />
                        <select
                          value={editStatus}
                          onChange={(e) => setEditStatus(e.target.value as any)}
                          className="border rounded p-2"
                        >
                          <option value="approved">Approved</option>
                          <option value="pending">Pending</option>
                          <option value="rejected">Rejected</option>
                        </select>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleSaveEdit(post._id)}
                            className="px-4 py-2 bg-sage text-white rounded"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="px-4 py-2 border rounded"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : null}

                    <Link href={`/post/${post.slug}`} target="_blank">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-sage-600 hover:bg-sage-700 text-white rounded-lg font-semibold flex items-center gap-2 text-sm shadow-lg"
                      >
                        <FaEye /> View
                      </motion.button>
                    </Link>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleEdit(post)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold flex items-center gap-2 text-sm shadow-lg"
                    >
                      <FaEdit /> Edit
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDelete(post._id, post.title)}
                      disabled={deleting === post._id}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold flex items-center gap-2 text-sm shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {deleting === post._id ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          Deleting...
                        </>
                      ) : (
                        <>
                          <FaTrash /> Delete
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
