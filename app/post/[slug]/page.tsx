"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { tomorrow } from "react-syntax-highlighter/dist/cjs/styles/prism";
import { FaClock, FaEye, FaHeart, FaShare, FaBookmark } from "react-icons/fa";
import ReadingProgress from "@/components/ReadingProgress";
import LikeButton from "@/components/LikeButton";
import CommentsSection from "@/components/CommentsSection";
import { Card } from "@/components/ui/card";
import LoadingSpinner, { SkeletonPost } from "@/components/LoadingSpinner";

export default function PostPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [toc, setToc] = useState<any[]>([]);
  const [readingMode, setReadingMode] = useState<
    "normal" | "reader" | "summary" | "story"
  >("normal");
  const [loading, setLoading] = useState(true);
  const [bookmarked, setBookmarked] = useState(false);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);

  useEffect(() => {
    if (slug) {
      fetchPost();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  useEffect(() => {
    if (post?._id) {
      fetchComments();
      checkBookmark();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [post]);

  useEffect(() => {
    if (post) {
      generateTOC();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [post]);

  const fetchPost = async () => {
    try {
      const res = await fetch(`/api/posts/${slug}`);
      if (!res.ok) {
        if (res.status === 404) {
          setPost(null);
          setLoading(false);
          return;
        }
        throw new Error("Failed to fetch post");
      }
      const data = await res.json();
      setPost(data);
    } catch (error) {
      console.error("Error fetching post:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const res = await fetch(`/api/comments?postId=${post._id}`);
      const data = await res.json();
      setComments(data);
    } catch (error) {
      console.error("Error fetching comments:", error);
    }
  };

  const checkBookmark = async () => {
    try {
      const res = await fetch(`/api/bookmarks?postId=${post._id}`);
      const data = await res.json();
      setBookmarked(!!data.bookmarked);
    } catch (error) {
      console.error("Bookmark check failed", error);
    }
  };

  const toggleBookmark = async () => {
    if (!post?._id) return;
    setBookmarkLoading(true);
    try {
      const res = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId: post._id }),
      });
      const data = await res.json();
      setBookmarked(!!data.bookmarked);
    } catch (error) {
      console.error("Bookmark toggle failed", error);
    } finally {
      setBookmarkLoading(false);
    }
  };

  const generateTOC = () => {
    const headings = post.content.match(/#{2,3}\s.+/g) || [];
    const tocItems = headings.map((heading: string, index: number) => {
      const level = heading.match(/^#+/)?.[0].length || 2;
      const text = heading.replace(/^#+\s/, "");
      return { id: `heading-${index}`, text, level };
    });
    setToc(tocItems);
  };

  if (loading) {
    return <LoadingSpinner message="Loading post..." />;
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-bold">Post not found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <ReadingProgress />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <Image
          src={post.thumbnail}
          alt={post.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 container mx-auto px-4 text-white text-center"
        >
          {post.category && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 rounded-full mb-4"
              style={{ backgroundColor: post.category.color || "#778873" }}
            >
              {post.category.name}
            </motion.div>
          )}

          <h1 className="text-5xl md:text-6xl font-bold mb-6 max-w-4xl mx-auto">
            {post.title}
          </h1>

          <div className="flex items-center justify-center gap-6 text-sm">
            <span className="flex items-center gap-2">
              <FaClock /> {post.readingTime} min read
            </span>
            <span className="flex items-center gap-2">
              <FaEye /> {post.views} views
            </span>
            <LikeButton postId={post._id} initialLikes={post.likes || 0} />
          </div>
        </motion.div>
      </section>

      {/* Reading Mode Selector */}
      <div className="sticky top-20 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md py-4 border-b">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex gap-4">
            {["normal", "reader", "summary", "story"].map((mode) => (
              <button
                key={mode}
                onClick={() => setReadingMode(mode as any)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  readingMode === mode
                    ? "bg-sage text-white"
                    : "bg-sage-lightest text-sage hover:bg-sage-light hover:text-white"
                }`}
              >
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </button>
            ))}
          </div>

          <div className="flex gap-4">
            <button className="p-2 rounded-full hover:bg-sage-lightest">
              <FaShare />
            </button>
            <button
              className={`p-2 rounded-full hover:bg-sage-lightest ${
                bookmarked ? "text-sage" : ""
              }`}
              onClick={toggleBookmark}
              disabled={bookmarkLoading}
            >
              <FaBookmark />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Table of Contents */}
          {readingMode === "normal" && (
            <aside className="lg:col-span-3">
              <div className="sticky top-40">
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-4">Table of Contents</h3>
                  <nav className="space-y-2">
                    {toc.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`block hover:text-sage transition-colors ${
                          item.level === 3 ? "ml-4 text-sm" : ""
                        }`}
                      >
                        {item.text}
                      </a>
                    ))}
                  </nav>
                </Card>

                {/* Author Card */}
                <Card className="p-6 mt-6">
                  <div className="flex items-center gap-4 mb-4">
                    <Image
                      src={post.author.avatar || "/default-avatar.png"}
                      alt={post.author.username}
                      width={60}
                      height={60}
                      className="rounded-full"
                    />
                    <div>
                      <h4 className="font-bold">{post.author.username}</h4>
                      <p className="text-sm text-muted-foreground">Author</p>
                    </div>
                  </div>
                  {post.author.bio && (
                    <p className="text-sm text-muted-foreground">
                      {post.author.bio}
                    </p>
                  )}
                </Card>
              </div>
            </aside>
          )}

          {/* Main Content */}
          <main
            className={
              readingMode === "normal" ? "lg:col-span-9" : "lg:col-span-12"
            }
          >
            {readingMode === "summary" && (post.summary || post.aiSummary) && (
              <Card className="p-8 mb-8 bg-gradient-sage text-white">
                <h2 className="text-2xl font-bold mb-4">AI Summary</h2>
                <p className="text-lg leading-relaxed">
                  {post.summary || post.aiSummary}
                </p>
              </Card>
            )}

            {readingMode === "story" ? (
              <div className="story-container">
                {(post.story_version || post.content || "")
                  .split("\n\n")
                  .map((paragraph: string, index: number) => (
                    <div key={index} className="story-slide">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="max-w-2xl text-center"
                      >
                        <p className="text-2xl leading-relaxed">{paragraph}</p>
                      </motion.div>
                    </div>
                  ))}
              </div>
            ) : (
              <article
                className={`prose prose-lg max-w-none ${
                  readingMode === "reader" ? "max-w-3xl mx-auto" : ""
                }`}
              >
                <ReactMarkdown
                  components={{
                    code({ node, inline, className, children, ...props }: any) {
                      const match = /language-(\w+)/.exec(className || "");
                      return !inline && match ? (
                        <SyntaxHighlighter
                          style={tomorrow as any}
                          language={match[1]}
                          PreTag="div"
                          {...props}
                        >
                          {String(children).replace(/\n$/, "")}
                        </SyntaxHighlighter>
                      ) : (
                        <code className={className} {...props}>
                          {children}
                        </code>
                      );
                    },
                  }}
                >
                  {post.content}
                </ReactMarkdown>
              </article>
            )}

            {/* Comments Section */}
            {readingMode === "normal" && <CommentsSection postId={post._id} />}
          </main>
        </div>
      </div>
    </div>
  );
}
