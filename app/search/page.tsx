"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FaSearch, FaTimes, FaClock, FaEye } from "react-icons/fa";
import { Input } from "@/components/ui/input";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [posts, setPosts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [author, setAuthor] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      searchPosts();
    }, 400);
    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, selectedCategory, author, page]);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const searchPosts = async () => {
    if (!query.trim() && !selectedCategory && !author.trim()) {
      setPosts([]);
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.append("search", query.trim());
      if (selectedCategory) params.append("category", selectedCategory);
      if (author.trim()) params.append("author", author.trim());
      params.append("page", page.toString());
      params.append("limit", "9");

      const res = await fetch(`/api/posts?${params}`, {
        // Cache for 1 minute
        headers: {
          "Cache-Control": "max-age=60",
        },
      });
      const data = await res.json();
      setPosts(data.posts || []);
      setTotalPages(data.pagination?.pages || 1);
    } catch (error) {
      console.error("Error searching posts:", error);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Search Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold text-center mb-8">
            <span className="text-gradient">Discover</span> Amazing Content
          </h1>

          <div className="max-w-2xl mx-auto relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sage text-xl" />
            <Input
              type="text"
              placeholder="Search for posts, topics, authors..."
              value={query}
              onChange={(e) => {
                setPage(1);
                setQuery(e.target.value);
              }}
              className="pl-12 pr-12 py-6 text-lg"
            />
            {query && (
              <button
                onClick={() => {
                  setQuery("");
                  setPage(1);
                }}
                className="absolute right-4 top-1/2 transform -translate-y-1/2"
              >
                <FaTimes className="text-sage text-xl" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-col items-center gap-4">
            <h2 className="text-2xl font-bold text-center">
              Filter by Category
            </h2>
            <div className="w-full max-w-sm">
              <Input
                type="text"
                placeholder="Filter by author username..."
                value={author}
                onChange={(e) => {
                  setPage(1);
                  setAuthor(e.target.value);
                }}
                className="py-3"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-4 justify-center mt-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedCategory("");
                setPage(1);
              }}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                selectedCategory === ""
                  ? "bg-sage text-white"
                  : "bg-sage-lightest text-sage hover:bg-sage-light hover:text-white"
              }`}
            >
              All
            </motion.button>

            {categories.map((category) => (
              <motion.button
                key={category._id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSelectedCategory(category._id);
                  setPage(1);
                }}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category._id
                    ? "text-white"
                    : "text-sage hover:text-white"
                }`}
                style={{
                  backgroundColor:
                    selectedCategory === category._id
                      ? category.color
                      : "transparent",
                  borderColor: category.color,
                  borderWidth: 2,
                }}
              >
                {category.name} ({category.postCount})
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Results */}
        <div>
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="spinner" />
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={query + selectedCategory}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {posts.length > 0 ? (
                  posts.map((post, index) => (
                    <motion.div
                      key={post._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, rotateY: 5 }}
                      className="glass-card rounded-xl overflow-hidden group cursor-pointer"
                    >
                      <Link href={`/post/${post.slug}`}>
                        <div className="relative h-48 overflow-hidden">
                          <Image
                            src={post.thumbnail}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div
                            className="absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold text-white"
                            style={{ backgroundColor: post.category.color }}
                          >
                            {post.category.name}
                          </div>
                        </div>

                        <div className="p-6">
                          <h3 className="text-xl font-bold mb-2 group-hover:text-sage transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">
                            {post.excerpt}
                          </p>

                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <div className="flex items-center gap-3">
                              <span className="flex items-center gap-1">
                                <FaClock /> {post.readingTime}min
                              </span>
                              <span className="flex items-center gap-1">
                                <FaEye /> {post.views}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="col-span-full text-center py-20"
                  >
                    <h2 className="text-3xl font-bold text-muted-foreground mb-4">
                      No posts found
                    </h2>
                    <p className="text-muted-foreground">
                      Try adjusting your search or filters
                    </p>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4 mt-10">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-4 py-2 rounded-lg border disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 rounded-lg border disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
