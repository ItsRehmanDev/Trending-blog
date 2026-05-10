"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import toast from "react-hot-toast";
import { useDropzone } from "react-dropzone";
import Image from "next/image";
import { FaImage } from "react-icons/fa";

export default function CreatePostPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [imagePreview, setImagePreview] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    summary: "",
    story_version: "",
    thumbnail: "",
    category: "",
  });
  const [readingTime, setReadingTime] = useState(1);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const words = formData.content
      .replace(/<[^>]*>/g, "")
      .trim()
      .split(/\s+/).filter(Boolean).length;
    setReadingTime(Math.max(1, Math.ceil(words / 200)));
  }, [formData.content]);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  const onDrop = async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    // Create preview
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
      // Immediately set a placeholder thumbnail so form can submit
      setFormData((prev) => ({
        ...prev,
        thumbnail: `https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800`,
      }));
    };
    reader.readAsDataURL(file);

    // Upload to server
    setImageLoading(true);
    const uploadFormData = new FormData();
    uploadFormData.append("file", file);

    try {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", "/api/upload");
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          setUploadProgress(Math.round((event.loaded / event.total) * 100));
        }
      };
      xhr.onload = () => {
        setImageLoading(false);
        if (xhr.status >= 200 && xhr.status < 300) {
          const data = JSON.parse(xhr.responseText);
          setFormData((prev) => ({ ...prev, thumbnail: data.url }));
        } else {
          toast.error("Image upload failed");
        }
      };
      xhr.onerror = () => {
        setImageLoading(false);
        toast.error("Image upload failed");
      };
      xhr.send(uploadFormData);
    } catch (error) {
      console.error("Upload error:", error);
      setImageLoading(false);
      toast.error("Upload failed");
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.content ||
      !formData.category ||
      !formData.summary ||
      !formData.story_version
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    if (!formData.thumbnail) {
      toast.error("Please upload a thumbnail image");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          ...formData,
          readingTime,
          status: "pending",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to create post");
        setLoading(false);
        return;
      }

      toast.success("Post submitted for review!");
      router.push(`/dashboard`);
    } catch (error) {
      toast.error("Something went wrong");
      setLoading(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-sage-600 dark:text-sage-400">Loading...</div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-lightest to-white dark:from-gray-900 dark:to-gray-800 px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Create New Post
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Share your story with the world
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                Title *
              </label>
              <Input
                type="text"
                placeholder="Enter your post title..."
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
                className="text-lg"
              />
            </div>

            {/* Thumbnail Upload */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                Thumbnail Image *{" "}
                {imageLoading && (
                  <span className="text-xs text-sage">(Uploading...)</span>
                )}
              </label>
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
                  isDragActive
                    ? "border-sage bg-sage-light/10"
                    : "border-gray-300 dark:border-gray-600 hover:border-sage"
                }`}
              >
                <input {...getInputProps()} />
                {imagePreview ? (
                  <div className="relative">
                    <Image
                      src={imagePreview}
                      alt="Thumbnail preview"
                      width={800}
                      height={400}
                      className="w-full rounded-lg object-cover"
                    />
                    <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                      {imageLoading
                        ? "Uploading..."
                        : "Click or drag to change image"}
                    </p>
                    {formData.thumbnail && (
                      <p className="mt-1 text-xs text-green-600 dark:text-green-400">
                        ✓ Image ready
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="py-8">
                    <FaImage className="text-5xl text-sage mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">
                      Drop your image here, or{" "}
                      <span className="text-sage font-semibold">browse</span>
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      Supports: JPG, PNG, GIF
                    </p>
                  </div>
                )}
              </div>
              {uploadProgress > 0 && uploadProgress < 100 && (
                <p className="text-xs text-gray-500 mt-2">
                  Uploading... {uploadProgress}%
                </p>
              )}
            </div>

            {/* Category */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                required
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sage"
              >
                <option value="">Select a category</option>
                {categories.map((cat: any) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Summary */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                Summary (for summary mode) *
              </label>
              <Textarea
                placeholder="Write a short summary for quick readers..."
                value={formData.summary}
                onChange={(e) =>
                  setFormData({ ...formData, summary: e.target.value })
                }
                required
                rows={4}
                className="resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.summary.length} characters
              </p>
            </div>

            {/* Content */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                Content *
              </label>
              <Textarea
                placeholder="Write your post content here..."
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                required
                rows={12}
                className="resize-none"
              />
              <p className="text-sm text-gray-500 mt-2">
                {formData.content.length} characters • Estimated reading time:{" "}
                {readingTime} min
              </p>
            </div>

            {/* Story Version */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                Story Version (for story mode) *
              </label>
              <Textarea
                placeholder="Tell this post as a story..."
                value={formData.story_version}
                onChange={(e) =>
                  setFormData({ ...formData, story_version: e.target.value })
                }
                required
                rows={8}
                className="resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.story_version.length} characters
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-sage hover:bg-sage-light text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:shadow-lg"
              >
                {loading ? "Submitting..." : "Submit for Review"}
              </Button>
              <Button
                type="button"
                onClick={() => router.back()}
                variant="outline"
                className="px-8"
              >
                Cancel
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
