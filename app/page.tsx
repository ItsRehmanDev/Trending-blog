"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaClock, FaEye, FaHeart } from "react-icons/fa";
import Magnetic from "@/components/Magnetic";
import LoadingSpinner, { SkeletonCard } from "@/components/LoadingSpinner";

// Client-only parallax component to avoid hydration issues
function ParallaxElements() {
  const [elements, setElements] = useState<
    Array<{ id: number; left: number; top: number }>
  >([]);

  useEffect(() => {
    setElements(
      Array.from({ length: 5 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
      }))
    );
  }, []);

  if (elements.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none">
      {elements.map((el, i) => (
        <motion.div
          key={el.id}
          className="absolute w-64 h-64 rounded-full bg-sage-light/10"
          style={{
            left: `${el.left}%`,
            top: `${el.top}%`,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  thumbnail: string;
  category: {
    name: string;
    slug: string;
    color: string;
  };
  author: {
    username: string;
    avatar: string;
  };
  readingTime: number;
  views: number;
  likes: number;
  publishedAt: string;
}

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [featuredPosts, setFeaturedPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [postsRes, featuredRes, categoriesRes] = await Promise.all([
        fetch("/api/posts?limit=12"),
        fetch("/api/posts?featured=true&limit=3"),
        fetch("/api/categories"),
      ]);

      const postsData = await postsRes.json();
      const featuredData = await featuredRes.json();
      const categoriesData = await categoriesRes.json();

      setPosts(Array.isArray(postsData?.posts) ? postsData.posts : []);
      setFeaturedPosts(
        Array.isArray(featuredData?.posts) ? featuredData.posts : []
      );
      setCategories(Array.isArray(categoriesData) ? categoriesData : []);
    } catch (error) {
      console.error("Error fetching data:", error);
      setPosts([]);
      setFeaturedPosts([]);
      setCategories([]);
    } finally {
      setLoading(false);
      setTimeout(() => setInitialLoad(false), 500);
    }
  };

  if (initialLoad) {
    return <LoadingSpinner message="Loading amazing content..." />;
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] sm:min-h-[80vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-sage opacity-20" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center"
        >
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6"
          >
            <span className="text-gradient">Trending</span>Blog
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-6 sm:mb-8 max-w-sm sm:max-w-xl lg:max-w-2xl mx-auto px-4"
          >
            Experience the future of blogging with AI-powered features, stunning
            animations, and modern design
          </motion.p>

          <Magnetic>
            <Link href="/search">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-sage text-white rounded-full font-semibold text-base sm:text-lg flex items-center gap-2 mx-auto hover-lift ripple shadow-lg hover:shadow-xl transition-all"
              >
                Explore Posts
                <FaArrowRight />
              </motion.button>
            </Link>
          </Magnetic>
        </motion.div>

        {/* Parallax Background Elements */}
        <ParallaxElements />
      </section>

      {/* Categories Section */}
      <section className="py-12 sm:py-16 lg:py-20 container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 lg:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
            Explore Categories
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg">
            Discover content that interests you
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-2 sm:gap-3 lg:gap-4 justify-center max-w-4xl mx-auto">
          {Array.isArray(categories) &&
            categories.map((category, index) => (
              <motion.div
                key={category._id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link href={`/category/${category.slug}`}>
                  <div
                    className="px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 lg:py-3 rounded-full font-semibold cursor-pointer glass-card text-sm sm:text-base shadow-md hover:shadow-lg transition-all"
                    style={{ borderColor: category.color }}
                  >
                    {category.name}
                  </div>
                </Link>
              </motion.div>
            ))}
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-12 sm:py-16 lg:py-20 bg-sage-lightest/30 dark:bg-gray-800/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 sm:mb-10 lg:mb-12 text-center"
            >
              Featured Posts
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {Array.isArray(featuredPosts) &&
                featuredPosts.map((post, index) => (
                  <motion.div
                    key={post._id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    whileHover={{ y: -10 }}
                    className="glass-card rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all"
                  >
                    <Link href={`/post/${post.slug}`} className="block">
                      <>
                        <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                          <Image
                            src={post.thumbnail}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div
                            className="absolute top-3 sm:top-4 right-3 sm:right-4 px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold shadow-lg"
                            style={{
                              backgroundColor: post.category.color,
                              color: "white",
                            }}
                          >
                            {post.category.name}
                          </div>
                        </div>

                        <div className="p-4 sm:p-5 lg:p-6">
                          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2 sm:mb-3 group-hover:text-sage transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground mb-3 sm:mb-4 line-clamp-2 text-sm sm:text-base">
                            {post.excerpt}
                          </p>

                          <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground">
                            <div className="flex items-center gap-2 sm:gap-4">
                              <span className="flex items-center gap-1">
                                <FaClock /> {post.readingTime} min
                              </span>
                              <span className="flex items-center gap-1">
                                <FaEye /> {post.views}
                              </span>
                            </div>
                            <span className="flex items-center gap-1">
                              <FaHeart className="text-red-500" /> {post.likes}
                            </span>
                          </div>
                        </div>
                      </>
                    </Link>
                  </motion.div>
                ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Posts */}
      <section className="py-12 sm:py-16 lg:py-20 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 sm:mb-10 lg:mb-12 text-center"
        >
          Recent Posts
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {Array.isArray(posts) &&
            posts.map((post, index) => (
              <motion.div
                key={post._id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all"
              >
                <Link href={`/post/${post.slug}`} className="block">
                  <>
                    <div className="relative h-44 sm:h-48 lg:h-52 overflow-hidden">
                      <Image
                        src={post.thumbnail}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-4 sm:p-5 lg:p-6">
                      <h3 className="text-lg sm:text-xl font-bold mb-2 group-hover:text-sage transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground mb-3 sm:mb-4 line-clamp-2 text-sm">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground">
                        <span className="truncate mr-2">
                          {post.author.username}
                        </span>
                        <span className="whitespace-nowrap">
                          {post.readingTime} min read
                        </span>
                      </div>
                    </div>
                  </>
                </Link>
              </motion.div>
            ))}
        </div>
      </section>
    </div>
  );
}
