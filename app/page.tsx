import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaClock, FaEye, FaHeart } from "react-icons/fa";
import Magnetic from "@/components/Magnetic";
import ParallaxElements from "@/components/ParallaxElements";
import connectDB from "@/lib/mongodb";
import Post from "@/models/Post";
import Category from "@/models/Category";
import { Suspense } from "react";

async function getData() {
  try {
    await connectDB();

    const [postsRaw, featuredRaw, categoriesRaw] = await Promise.all([
      Post.find({ status: "approved" })
        .sort({ createdAt: -1 })
        .limit(12)
        .populate("author", "username avatar")
        .populate("category", "name slug color")
        .lean()
        .maxTimeMS(5000),
      Post.find({ status: "approved", featured: true })
        .limit(3)
        .populate("author", "username avatar")
        .populate("category", "name slug color")
        .lean()
        .maxTimeMS(5000),
      Category.find().lean().maxTimeMS(3000),
    ]);

    // Serialization helper
    const serialize = (data: any) => JSON.parse(JSON.stringify(data));

    return {
      posts: serialize(postsRaw),
      featuredPosts: serialize(featuredRaw),
      categories: serialize(categoriesRaw),
    };
  } catch (error) {
    console.error("HomePage getData error:", error);
    // Return mock data as fallback
    return {
      posts: [],
      featuredPosts: [],
      categories: [
        {
          _id: "1",
          name: "Technology",
          slug: "technology",
          color: "#778873",
          icon: "FaLaptop",
          postCount: 0,
        },
        {
          _id: "2",
          name: "Design",
          slug: "design",
          color: "#A1BC98",
          icon: "FaPalette",
          postCount: 0,
        },
      ],
    };
  }
}

// Client wrapper for Motion components
import {
  MotionDiv,
  MotionH1,
  MotionP,
  MotionButton,
  MotionH2,
} from "@/components/MotionWrapper";

// Enable static generation with revalidation for better performance
export const revalidate = 60; // Revalidate every 60 seconds

export default async function HomePage() {
  const { posts, featuredPosts, categories } = await getData();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] sm:min-h-[80vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-sage opacity-20" />

        <MotionDiv
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center"
        >
          <MotionH1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6"
          >
            <span className="text-gradient">Trending</span>Blog
          </MotionH1>

          <MotionP
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-6 sm:mb-8 max-w-sm sm:max-w-xl lg:max-w-2xl mx-auto px-4"
          >
            Experience the future of blogging with AI-powered features, stunning
            animations, and modern design
          </MotionP>

          <Magnetic>
            <Link href="/search">
              <MotionButton
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-sage text-white rounded-full font-semibold text-base sm:text-lg flex items-center gap-2 mx-auto hover-lift ripple shadow-lg hover:shadow-xl transition-all"
              >
                Explore Posts
                <FaArrowRight />
              </MotionButton>
            </Link>
          </Magnetic>
        </MotionDiv>

        {/* Parallax Background Elements */}
        <ParallaxElements />
      </section>

      {/* Categories Section */}
      <section className="py-12 sm:py-16 lg:py-20 container mx-auto px-4 sm:px-6 lg:px-8">
        <MotionDiv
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
        </MotionDiv>

        <div className="flex flex-wrap gap-2 sm:gap-3 lg:gap-4 justify-center max-w-4xl mx-auto">
          {categories.map((category: any, index: number) => (
            <MotionDiv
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
            </MotionDiv>
          ))}
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-12 sm:py-16 lg:py-20 bg-sage-lightest/30 dark:bg-gray-800/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <MotionH2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 sm:mb-10 lg:mb-12 text-center"
            >
              Featured Posts
            </MotionH2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {featuredPosts.map((post: any, index: number) => (
                <MotionDiv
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
                          src={
                            post.thumbnail_url ||
                            post.thumbnail ||
                            "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800"
                          }
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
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
                </MotionDiv>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Posts */}
      <section className="py-12 sm:py-16 lg:py-20 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <MotionH2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 sm:mb-10 lg:mb-12 text-center"
        >
          Recent Posts
        </MotionH2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {posts.map((post: any, index: number) => (
            <MotionDiv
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
                      src={
                        post.thumbnail_url ||
                        post.thumbnail ||
                        "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800"
                      }
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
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
            </MotionDiv>
          ))}
        </div>
      </section>
    </div>
  );
}
