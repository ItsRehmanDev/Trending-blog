"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaBars,
  FaTimes,
  FaPlus,
  FaList,
  FaTags,
  FaChartBar,
  FaHome,
  FaClock,
  FaUsers,
} from "react-icons/fa";
import CreatePost from "@/components/admin/CreatePost";
import ManageCategories from "@/components/admin/ManageCategories";
import Analytics from "@/components/admin/Analytics";
import PendingPosts from "@/components/admin/PendingPosts";
import ManagePosts from "@/components/admin/ManagePosts";
import UserManager from "@/components/admin/UserManager";
import Link from "next/link";

export default function AdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("create");

  const menuItems = [
    { id: "create", label: "Create Post", icon: <FaPlus /> },
    { id: "pending", label: "Pending Posts", icon: <FaClock /> },
    { id: "posts", label: "Manage Posts", icon: <FaList /> },
    { id: "categories", label: "Categories", icon: <FaTags /> },
    { id: "analytics", label: "Analytics", icon: <FaChartBar /> },
    { id: "users", label: "Users", icon: <FaUsers /> },
  ];

  return (
    <div className="min-h-screen bg-sage-lightest/20 dark:bg-gray-900">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-800 shadow-xl z-50"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-gradient">Admin Panel</h1>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
              <FaTimes className="text-xl" />
            </button>
          </div>

          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full mb-6 px-4 py-3 bg-sage-light text-white rounded-lg flex items-center gap-3"
            >
              <FaHome /> Back to Site
            </motion.button>
          </Link>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <motion.button
                key={item.id}
                whileHover={{ x: 5 }}
                onClick={() => setActiveTab(item.id)}
                className={`w-full px-4 py-3 rounded-lg flex items-center gap-3 transition-all ${
                  activeTab === item.id
                    ? "bg-sage text-white"
                    : "hover:bg-sage-lightest"
                }`}
              >
                {item.icon}
                {item.label}
              </motion.button>
            ))}
          </nav>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div
        className={`transition-all duration-300 ${
          sidebarOpen ? "lg:ml-64" : "ml-0"
        }`}
      >
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm p-4 flex items-center justify-between sticky top-0 z-40">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-sage-lightest rounded-lg"
          >
            <FaBars className="text-xl" />
          </button>

          <h2 className="text-2xl font-bold">
            {menuItems.find((item) => item.id === activeTab)?.label}
          </h2>

          <div className="w-10" />
        </header>

        {/* Content Area */}
        <main className="p-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {activeTab === "create" && <CreatePost />}
            {activeTab === "pending" && <PendingPosts />}
            {activeTab === "categories" && <ManageCategories />}
            {activeTab === "analytics" && <Analytics />}
            {activeTab === "posts" && <ManagePosts />}
            {activeTab === "users" && <UserManager />}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
