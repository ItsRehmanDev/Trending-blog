"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useDropzone } from "react-dropzone";
import Image from "next/image";
import { FaImage, FaMagic, FaCalendar } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import Tooltip from "@/components/ui/tooltip";
import toast from "react-hot-toast";
import RichTextEditor from "./RichTextEditor";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [summary, setSummary] = useState("");
  const [storyVersion, setStoryVersion] = useState("");
  const [category, setCategory] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [status, setStatus] = useState<"pending" | "approved" | "rejected">(
    "pending"
  );
  const [scheduledFor, setScheduledFor] = useState("");
  const [featured, setFeatured] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [readingTime, setReadingTime] = useState(1);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const words = content
      .replace(/<[^>]*>/g, "")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    setReadingTime(Math.max(1, Math.ceil(words / 200)));
  }, [content]);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setThumbnail(reader.result as string);
    reader.readAsDataURL(file);

    const form = new FormData();
    form.append("file", file);
    setUploadProgress(5);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/upload");
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        setUploadProgress(Math.round((event.loaded / event.total) * 100));
      }
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        const data = JSON.parse(xhr.responseText);
        setThumbnail(data.url);
      } else {
        toast.error("Image upload failed");
      }
    };
    xhr.onerror = () => toast.error("Image upload failed");
    xhr.send(form);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: false,
  });

  const generateSEO = () => {
    if (!content) {
      toast.error("Please add content first");
      return;
    }

    const autoDescription = content.substring(0, 160).replace(/<[^>]*>/g, "");
    setMetaDescription(autoDescription);
    toast.success("SEO data generated!");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !content || !thumbnail || !category || !summary || !storyVersion) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          title,
          content,
          summary,
          story_version: storyVersion,
          thumbnail,
          category,
          metaDescription: metaDescription || summary,
          status,
          scheduledFor: scheduledFor || null,
          featured,
          readingTime,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Post created successfully!");
        resetForm();
      } else {
        toast.error(data.error || "Failed to create post");
      }
    } catch (error: any) {
      console.error("Error creating post:", error);
      toast.error(error.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setTitle("");
    setContent("");
    setSummary("");
    setStoryVersion("");
    setCategory("");
    setMetaDescription("");
    setThumbnail("");
    setStatus("pending");
    setScheduledFor("");
    setFeatured(false);
    setReadingTime(1);
    setUploadProgress(0);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-5xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div>
                <label className="block font-semibold mb-2">
                  Title *
                  <Tooltip text="The main heading of your post. Make it catchy and descriptive!" />
                </label>
                <Input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter post title..."
                  className="text-2xl font-bold"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Content *
                  <Tooltip text="Write your article content here. Use the rich text editor for formatting, adding images, code blocks, and more." />
                </label>
                <RichTextEditor value={content} onChange={setContent} />
                <p className="text-xs text-muted-foreground mt-2">
                  Estimated reading time: {readingTime} min
                </p>
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Summary (used in summary mode) *
                  <Tooltip text="Short overview displayed in summary mode and previews." />
                </label>
                <Textarea
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Brief description of your post..."
                  rows={3}
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Story Version (used in story mode) *
                </label>
                <Textarea
                  value={storyVersion}
                  onChange={(e) => setStoryVersion(e.target.value)}
                  placeholder="Tell this article as a story..."
                  rows={5}
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Meta Description
                  <Tooltip text="Used for SEO snippets. Defaults to summary if left blank." />
                </label>
                <Textarea
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="Brief description for search engines..."
                  rows={3}
                />
                <Button
                  type="button"
                  onClick={generateSEO}
                  variant="outline"
                  className="mt-2"
                >
                  <FaMagic className="mr-2" /> Auto-Generate
                </Button>
              </div>
            </motion.div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Thumbnail Upload */}
          <Card className="p-6">
            <h3 className="font-bold mb-4">
              Featured Image *
              <Tooltip text="Upload a high-quality image that represents your post. Recommended size: 1200x630px" />
            </h3>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
                isDragActive
                  ? "border-sage bg-sage-lightest"
                  : "border-sage-light"
              }`}
            >
              <input {...getInputProps()} />
              {thumbnail ? (
                <Image
                  src={thumbnail}
                  alt="Thumbnail"
                  width={800}
                  height={400}
                  className="w-full rounded-lg object-cover"
                />
              ) : (
                <div>
                  <FaImage className="text-5xl text-sage mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Drag & drop or click to upload
                  </p>
                </div>
              )}
            </div>
            {uploadProgress > 0 && uploadProgress < 100 && (
              <p className="text-xs text-muted-foreground mt-2">
                Uploading... {uploadProgress}%
              </p>
            )}
          </Card>

          {/* Category */}
          <Card className="p-6">
            <h3 className="font-bold mb-4">
              Category *
              <Tooltip text="Select the category that best fits your post content" />
            </h3>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-2 rounded-lg border border-sage-light focus:ring-2 focus:ring-sage"
              required
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </Card>

          {/* Publishing Options */}
          <Card className="p-6">
            <h3 className="font-bold mb-4">Publishing</h3>

            <div className="space-y-4">
              <div>
                <label className="block mb-2">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full p-2 rounded-lg border border-sage-light focus:ring-2 focus:ring-sage"
                >
                  <option value="pending">Pending Review</option>
                  <option value="approved">Approved (publish now)</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              {status === "approved" && (
                <div>
                  <label className="flex items-center gap-2 mb-2">
                    <FaCalendar /> Publish Date
                  </label>
                  <Input
                    type="datetime-local"
                    value={scheduledFor}
                    onChange={(e) => setScheduledFor(e.target.value)}
                  />
                </div>
              )}

              <div className="flex items-center justify-between">
                <label className="font-semibold">Featured Post</label>
                <Switch checked={featured} onCheckedChange={setFeatured} />
              </div>
            </div>
          </Card>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full py-6 text-lg ripple"
          >
            {loading ? "Creating..." : "Create Post"}
          </Button>
        </div>
      </div>
    </form>
  );
}
