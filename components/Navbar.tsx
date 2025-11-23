"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import NotificationBell from "./NotificationBell";
import {
  FaBlog,
  FaSearch,
  FaUserCircle,
  FaSignOutAlt,
  FaUser,
  FaPlus,
} from "react-icons/fa";
import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { data: session, status } = useSession();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg"
          : "bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2"
          >
            <FaBlog className="text-3xl text-sage" />
            <span className="text-2xl font-bold text-gradient">
              NextGen Blog
            </span>
          </motion.div>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/search">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <FaSearch className="text-xl text-sage cursor-pointer" />
            </motion.div>
          </Link>

          <ThemeToggle />

          {/* Notification Bell - Only show when logged in */}
          {status === "authenticated" && session?.user && <NotificationBell />}

          {status === "authenticated" && session?.user ? (
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 cursor-pointer"
              >
                {(session.user as any).avatar ? (
                  <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-sage-500">
                    <Image
                      src={(session.user as any).avatar}
                      alt={session.user.name || "User"}
                      width={32}
                      height={32}
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <FaUserCircle className="text-2xl text-sage" />
                )}
                <span className="text-sage-700 dark:text-sage-300 font-medium hidden md:block">
                  {session.user.name}
                </span>
              </motion.div>

              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-sage-200 dark:border-sage-700 overflow-hidden"
                >
                  <Link href={`/user/${session.user.name}`}>
                    <div className="px-4 py-3 hover:bg-sage-100 dark:hover:bg-sage-900/30 flex items-center gap-2 cursor-pointer border-b border-sage-200 dark:border-sage-700 text-sage-800 dark:text-white">
                      <FaUserCircle className="text-sage-600 dark:text-sage-300" />
                      <span>My Profile</span>
                    </div>
                  </Link>
                  <Link
                    href={
                      (session.user as any).role === "admin"
                        ? "/admin"
                        : "/dashboard"
                    }
                  >
                    <div className="px-4 py-3 hover:bg-sage-100 dark:hover:bg-sage-900/30 flex items-center gap-2 cursor-pointer text-sage-800 dark:text-white">
                      <FaUser className="text-sage-600 dark:text-sage-300" />
                      <span>
                        {(session.user as any).role === "admin"
                          ? "Admin Panel"
                          : "Dashboard"}
                      </span>
                    </div>
                  </Link>
                  <Link href="/create-post">
                    <div className="px-4 py-3 hover:bg-sage-100 dark:hover:bg-sage-900/30 flex items-center gap-2 cursor-pointer text-sage-800 dark:text-white border-b border-sage-200 dark:border-sage-700">
                      <FaPlus className="text-sage-600 dark:text-sage-300" />
                      <span>Create Post</span>
                    </div>
                  </Link>
                  <div
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 cursor-pointer text-red-600 dark:text-red-400 border-t border-sage-200 dark:border-sage-700"
                  >
                    <FaSignOutAlt />
                    <span>Logout</span>
                  </div>
                </motion.div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#778873] to-[#5f6f5a] hover:from-[#5f6f5a] hover:to-[#4a5545] text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  Login
                </motion.button>
              </Link>
              <Link href="/signup">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2.5 border-2 border-[#778873] text-[#778873] dark:text-[#a8b8a3] hover:bg-[#778873] hover:text-white dark:hover:bg-[#778873] dark:hover:text-white rounded-lg font-semibold transition-all"
                >
                  Sign Up
                </motion.button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
