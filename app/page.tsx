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
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-sage opacity-20" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 z-10 text-center"
        >
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold mb-6"
          >
            <span className="text-gradient">NextGen</span> Blog
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            Experience the future of blogging with AI-powered features, stunning
            animations, and modern design
          </motion.p>

          <Magnetic>
            <Link href="/search">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-sage text-white rounded-full font-semibold text-lg flex items-center gap-2 mx-auto hover-lift ripple"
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
      <section className="py-20 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">Explore Categories</h2>
          <p className="text-muted-foreground">
            Discover content that interests you
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-4 justify-center">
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
                    className="px-6 py-3 rounded-full font-semibold cursor-pointer glass-card"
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
        <section className="py-20 bg-sage-lightest/30 dark:bg-gray-800/30">
          <div className="container mx-auto px-4">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl font-bold mb-12 text-center"
            >
              Featured Posts
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8">
              {Array.isArray(featuredPosts) &&
                featuredPosts.map((post, index) => (
                  <motion.div
                    key={post._id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    whileHover={{ y: -10 }}
                    className="glass-card rounded-xl overflow-hidden group cursor-pointer"
                  >
                    <Link href={`/post/${post.slug}`} className="block">
                      <>
                        <div className="relative h-64 overflow-hidden">
                          <Image
                            src={post.thumbnail}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div
                            className="absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold"
                            style={{
                              backgroundColor: post.category.color,
                              color: "white",
                            }}
                          >
                            {post.category.name}
                          </div>
                        </div>

                        <div className="p-6">
                          <h3 className="text-2xl font-bold mb-3 group-hover:text-sage transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground mb-4 line-clamp-2">
                            {post.excerpt}
                          </p>

                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <div className="flex items-center gap-4">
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
      <section className="py-20 container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Recent Posts
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.isArray(posts) &&
            posts.map((post, index) => (
              <motion.div
                key={post._id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card rounded-xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-shadow"
              >
                <Link href={`/post/${post.slug}`} className="block">
                  <>
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={post.thumbnail}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-sage transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{post.author.username}</span>
                        <span>{post.readingTime} min read</span>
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
