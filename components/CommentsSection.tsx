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
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState("");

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

  const handleLike = async (commentId: string) => {
    try {
      await fetch(`/api/comments/${commentId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "like" }),
      });
      fetchComments();
    } catch (error) {
      toast.error("Unable to like comment");
    }
  };

  const handleReport = async (commentId: string) => {
    const reason = prompt("Reason for report?", "Inappropriate") || "Inappropriate";
    try {
      await fetch(`/api/comments/${commentId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "report", reason }),
      });
      toast.success("Reported");
    } catch (error) {
      toast.error("Unable to report");
    }
  };

  const handleDelete = async (commentId: string) => {
    try {
      const res = await fetch(`/api/comments/${commentId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        toast.error("Failed to delete");
        return;
      }
      fetchComments();
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  const handleSaveEdit = async (commentId: string) => {
    if (!editingContent.trim()) return;
    try {
      const res = await fetch(`/api/comments/${commentId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: editingContent }),
      });
      if (!res.ok) {
        toast.error("Failed to update");
        return;
      }
      setEditingId(null);
      setEditingContent("");
      fetchComments();
    } catch (error) {
      toast.error("Failed to update");
    }
  };

  const renderComment = (comment: Comment, isReply = false) => (
    <motion.div
      key={comment._id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${
        isReply ? "ml-6 sm:ml-8 md:ml-12 mt-3 sm:mt-4" : "mt-4 sm:mt-6"
      } bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-sage-200 dark:border-sage-700 shadow-sm hover:shadow-md transition-shadow`}
    >
      <div className="flex items-start gap-2 sm:gap-3">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden flex-shrink-0">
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
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="font-semibold text-sm sm:text-base text-sage-800 dark:text-sage-100 truncate">
              {comment.author.username}
            </span>
            <span className="text-xs text-sage-500 whitespace-nowrap">
              {new Date(comment.createdAt).toLocaleDateString()}
            </span>
          </div>
          {editingId === comment._id ? (
            <div className="space-y-2">
              <textarea
                value={editingContent}
                onChange={(e) => setEditingContent(e.target.value)}
                className="w-full border rounded-lg p-2 text-sm"
                rows={3}
              />
              <div className="flex gap-2 text-xs">
                <button
                  onClick={() => handleSaveEdit(comment._id)}
                  className="px-3 py-1 bg-sage text-white rounded"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setEditingId(null);
                    setEditingContent("");
                  }}
                  className="px-3 py-1 border rounded"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm sm:text-base text-sage-700 dark:text-sage-300 break-words">
              {comment.content}
            </p>
          )}
          {!isReply && (
            <button
              onClick={() =>
                setReplyTo(replyTo === comment._id ? null : comment._id)
              }
              className="mt-2 text-xs sm:text-sm text-sage-600 dark:text-sage-400 hover:text-sage-800 dark:hover:text-sage-200 flex items-center gap-1 font-medium transition-colors"
            >
              <FaReply /> Reply
            </button>
          )}
          <div className="flex gap-3 text-xs text-sage-500 mt-2">
            <button onClick={() => handleLike(comment._id)}>Like</button>
            {session?.user?.id === comment.author._id && (
              <>
                <button
                  onClick={() => {
                    setEditingId(comment._id);
                    setEditingContent(comment.content);
                  }}
                >
                  Edit
                </button>
                <button onClick={() => handleDelete(comment._id)}>Delete</button>
              </>
            )}
            <button onClick={() => handleReport(comment._id)}>Report</button>
          </div>
        </div>
      </div>

      {replyTo === comment._id && (
        <div className="mt-3 sm:mt-4 ml-6 sm:ml-8 md:ml-12">
          <textarea
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            placeholder="Write a reply..."
            className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-sage-300 dark:border-sage-700 bg-white dark:bg-gray-900 text-sage-800 dark:text-sage-100 resize-none text-sm sm:text-base focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-all"
            rows={3}
          />
          <div className="flex gap-2 mt-2 sm:mt-3">
            <button
              onClick={() => handleSubmitReply(comment._id)}
              disabled={loading}
              className="px-3 sm:px-4 py-1.5 sm:py-2 bg-sage-600 hover:bg-sage-700 text-white rounded-lg text-xs sm:text-sm font-medium shadow-md hover:shadow-lg transition-all disabled:opacity-50"
            >
              {loading ? "Posting..." : "Post Reply"}
            </button>
            <button
              onClick={() => {
                setReplyTo(null);
                setReplyContent("");
              }}
              className="px-3 sm:px-4 py-1.5 sm:py-2 bg-sage-100 dark:bg-sage-900 text-sage-700 dark:text-sage-300 rounded-lg text-xs sm:text-sm font-medium hover:bg-sage-200 dark:hover:bg-sage-800 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-3 sm:mt-4">
          {comment.replies.map((reply) => renderComment(reply, true))}
        </div>
      )}
    </motion.div>
  );

  return (
    <div className="mt-8 sm:mt-10 lg:mt-12">
      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-sage-800 dark:text-sage-100 mb-4 sm:mb-6">
        Comments ({comments.length})
      </h3>

      {/* Comment Form */}
      {session?.user ? (
        <form onSubmit={handleSubmitComment} className="mb-6 sm:mb-8">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-sage-300 dark:border-sage-700 bg-white dark:bg-gray-900 text-sage-800 dark:text-sage-100 resize-none text-sm sm:text-base focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-all"
            rows={4}
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-3 px-4 sm:px-6 py-2 sm:py-3 bg-sage-600 hover:bg-sage-700 text-white rounded-lg sm:rounded-xl font-medium text-sm sm:text-base shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
          >
            {loading ? "Posting..." : "Post Comment"}
          </button>
        </form>
      ) : (
        <div className="mb-6 sm:mb-8 p-4 sm:p-6 bg-sage-50 dark:bg-sage-900/20 rounded-lg sm:rounded-xl border border-sage-200 dark:border-sage-800 text-center">
          <p className="text-sm sm:text-base text-sage-600 dark:text-sage-400 mb-3">
            Please login to leave a comment
          </p>
          <button
            onClick={() => router.push("/login")}
            className="px-4 sm:px-6 py-2 bg-sage-600 hover:bg-sage-700 text-white rounded-lg font-medium text-sm sm:text-base shadow-md hover:shadow-lg transition-all"
          >
            Login
          </button>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-2 sm:space-y-4">
        {comments.map((comment) => renderComment(comment))}
      </div>
    </div>
  );
}
