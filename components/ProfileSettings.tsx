"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { FaCamera, FaUser, FaSave } from "react-icons/fa";
import { useDropzone } from "react-dropzone";
import Image from "next/image";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Tooltip from "@/components/ui/tooltip";

export default function ProfileSettings() {
  const { data: session, update } = useSession();
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [avatarPreview, setAvatarPreview] = useState("");

  useEffect(() => {
    if (session?.user) {
      setUsername((session.user as any).username || "");
      setBio((session.user as any).bio || "");
      setAvatar((session.user as any).avatar || "");
      setAvatarPreview((session.user as any).avatar || "");
    }
  }, [session]);

  const onDrop = async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    // Create preview
    const reader = new FileReader();
    reader.onload = () => {
      setAvatarPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Upload avatar
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      const data = await res.json();
      setAvatar(data.url);
      toast.success("Avatar uploaded!");
    } catch (error) {
      toast.error("Failed to upload avatar");
      // Use preview as fallback
      setAvatar(reader.result as string);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/user/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          username,
          bio,
          avatar: avatar || avatarPreview,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to update profile");
        return;
      }

      toast.success("Profile updated successfully!");

      // Update session
      await update({
        ...session,
        user: {
          ...session?.user,
          username: data.user.username,
          avatar: data.user.avatar,
          bio: data.user.bio,
        },
      });
    } catch (error: any) {
      console.error("Update profile error:", error);
      toast.error(error.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sm:p-8"
      >
        <h2 className="text-2xl font-bold text-sage-800 dark:text-sage-100 mb-6">
          Profile Settings
        </h2>

        {/* Avatar Upload */}
        <div className="mb-6">
          <label className="block font-semibold mb-2 text-sage-700 dark:text-sage-300">
            Profile Photo
            <Tooltip text="Click to upload a new profile photo. Recommended size: 200x200px" />
          </label>
          <div className="flex items-center gap-6">
            <div className="relative">
              {avatarPreview ? (
                <Image
                  src={avatarPreview}
                  alt="Avatar"
                  width={100}
                  height={100}
                  className="rounded-full object-cover border-4 border-sage-300 dark:border-sage-700"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-sage-200 dark:bg-sage-800 flex items-center justify-center">
                  <FaUser className="text-3xl text-sage-600 dark:text-sage-400" />
                </div>
              )}
            </div>
            <div
              {...getRootProps()}
              className="flex-1 border-2 border-dashed border-sage-300 dark:border-sage-700 rounded-lg p-4 text-center cursor-pointer hover:border-sage-500 dark:hover:border-sage-500 transition-colors"
            >
              <input {...getInputProps()} />
              <FaCamera className="text-2xl text-sage-600 dark:text-sage-400 mx-auto mb-2" />
              <p className="text-sm text-sage-600 dark:text-sage-400">
                Click or drag to upload
              </p>
            </div>
          </div>
        </div>

        {/* Username */}
        <div className="mb-6">
          <label className="block font-semibold mb-2 text-sage-700 dark:text-sage-300">
            Username
            <Tooltip text="Your unique username. Must be 3-30 characters long." />
          </label>
          <Input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            minLength={3}
            maxLength={30}
            required
          />
        </div>

        {/* Bio */}
        <div className="mb-6">
          <label className="block font-semibold mb-2 text-sage-700 dark:text-sage-300">
            Bio
            <Tooltip text="Tell readers about yourself. Maximum 500 characters." />
          </label>
          <Textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Write a short bio about yourself..."
            maxLength={500}
            rows={4}
            className="resize-none"
          />
          <p className="text-xs text-sage-500 dark:text-sage-400 mt-1">
            {bio.length}/500 characters
          </p>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-sage-600 to-sage-700 hover:from-sage-700 hover:to-sage-800 text-white font-semibold py-3 rounded-lg shadow-lg flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Saving...
            </>
          ) : (
            <>
              <FaSave /> Save Changes
            </>
          )}
        </Button>
      </motion.div>
    </form>
  );
}
