"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { FaReply } from "react-icons/fa";
import Image from "next/image";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface CommentProps {
  postId: string;
}

interface Comment {
  _id: string;
  content: string;
  author: {
    _id: string;
    username: string;
    avatar: string;
  };
  createdAt: string;
  replies: Comment[];
}

export default function CommentsSection({ postId }: CommentProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postId]);

  const fetchComments = async () => {
    try {
      const res = await fetch(`/api/comments?postId=${postId}`);
      const data = await res.json();
      setComments(data);
    } catch (error) {
      console.error("Failed to fetch comments:", error);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!session?.user) {
      toast.error("Please login to comment");
      router.push("/login");
      return;
    }

    if (!newComment.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          postId,
          content: newComment,
        }),
      });

      if (res.ok) {
        toast.success("Comment added");
        setNewComment("");
        fetchComments();
      } else {
        toast.error("Failed to add comment");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReply = async (parentId: string) => {
    if (!session?.user) {
      toast.error("Please login to reply");
      router.push("/login");
      return;
    }

    if (!replyContent.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          postId,
          content: replyContent,
          parentCommentId: parentId,
        }),
      });

      if (res.ok) {
        toast.success("Reply added");
        setReplyContent("");
        setReplyTo(null);
        fetchComments();
      } else {
        toast.error("Failed to add reply");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const renderComment = (comment: Comment, isReply = false) => (
    <motion.div
      key={comment._id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${
        isReply ? "ml-12 mt-4" : "mt-6"
      } bg-white dark:bg-gray-800 rounded-lg p-4 border border-sage-200 dark:border-sage-700`}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
          <Image
            src={
              comment.author.avatar ||
              `https://ui-avatars.com/api/?name=${comment.author.username}&background=778873&color=fff`
            }
            alt={comment.author.username}
            width={40}
            height={40}
            className="object-cover"
          />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-sage-800 dark:text-sage-100">
              {comment.author.username}
            </span>
            <span className="text-xs text-sage-500">
              {new Date(comment.createdAt).toLocaleDateString()}
            </span>
          </div>
          <p className="text-sage-700 dark:text-sage-300">{comment.content}</p>
          {!isReply && (
            <button
              onClick={() =>
                setReplyTo(replyTo === comment._id ? null : comment._id)
              }
              className="mt-2 text-sm text-sage-600 dark:text-sage-400 hover:text-sage-800 dark:hover:text-sage-200 flex items-center gap-1"
            >
              <FaReply /> Reply
            </button>
          )}
        </div>
      </div>

      {replyTo === comment._id && (
        <div className="mt-4 ml-12">
          <textarea
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            placeholder="Write a reply..."
            className="w-full px-4 py-2 rounded-lg border border-sage-300 dark:border-sage-700 bg-white dark:bg-gray-900 text-sage-800 dark:text-sage-100 resize-none"
            rows={3}
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => handleSubmitReply(comment._id)}
              disabled={loading}
              className="px-4 py-2 bg-sage-600 hover:bg-sage-700 text-white rounded-lg text-sm font-medium"
            >
              {loading ? "Posting..." : "Post Reply"}
            </button>
            <button
              onClick={() => {
                setReplyTo(null);
                setReplyContent("");
              }}
              className="px-4 py-2 bg-sage-100 dark:bg-sage-900 text-sage-700 dark:text-sage-300 rounded-lg text-sm font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-4">
          {comment.replies.map((reply) => renderComment(reply, true))}
        </div>
      )}
    </motion.div>
  );

  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold text-sage-800 dark:text-sage-100 mb-6">
        Comments ({comments.length})
      </h3>

      {/* Comment Form */}
      {session?.user ? (
        <form onSubmit={handleSubmitComment} className="mb-8">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            className="w-full px-4 py-3 rounded-lg border border-sage-300 dark:border-sage-700 bg-white dark:bg-gray-900 text-sage-800 dark:text-sage-100 resize-none"
            rows={4}
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-3 px-6 py-3 bg-sage-600 hover:bg-sage-700 text-white rounded-lg font-medium"
          >
            {loading ? "Posting..." : "Post Comment"}
          </button>
        </form>
      ) : (
        <div className="mb-8 p-6 bg-sage-50 dark:bg-sage-900/20 rounded-lg border border-sage-200 dark:border-sage-800 text-center">
          <p className="text-sage-600 dark:text-sage-400 mb-3">
            Please login to leave a comment
          </p>
          <button
            onClick={() => router.push("/login")}
            className="px-6 py-2 bg-sage-600 hover:bg-sage-700 text-white rounded-lg font-medium"
          >
            Login
          </button>
        </div>
      )}

      {/* Comments List */}
      <div>{comments.map((comment) => renderComment(comment))}</div>
    </div>
  );
}
