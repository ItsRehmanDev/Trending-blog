"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import NotificationBell from "./NotificationBell";
import {
  FaBlog,
  FaSearch,
  FaUserCircle,
  FaSignOutAlt,
  FaUser,
  FaPlus,
  FaBars,
  FaTimes,
  FaHome,
} from "react-icons/fa";
import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";

export default function Navbar() {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const { data: session, status } = useSession();

  // Close mobile menu on screen resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setShowMobileMenu(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (showMobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [showMobileMenu]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-lg transition-all duration-300"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" onClick={() => setShowMobileMenu(false)}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2"
            >
              <FaBlog className="text-2xl sm:text-3xl text-sage" />
              <span className="text-xl sm:text-2xl font-bold text-gradient">
                TrendingBlog
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            <Link href="/search">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 hover:bg-sage-100 dark:hover:bg-sage-900/30 rounded-full transition-colors"
              >
                <FaSearch className="text-lg lg:text-xl text-sage cursor-pointer" />
              </motion.div>
            </Link>

            <ThemeToggle />

            {status === "authenticated" && session?.user && (
              <NotificationBell />
            )}

            {status === "authenticated" && session?.user ? (
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 cursor-pointer p-2 hover:bg-sage-100 dark:hover:bg-sage-900/30 rounded-full transition-colors"
                >
                  {(session.user as any).avatar ? (
                    <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full overflow-hidden border-2 border-sage-500">
                      <Image
                        src={(session.user as any).avatar}
                        alt={session.user.name || "User"}
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <FaUserCircle className="text-2xl lg:text-3xl text-sage" />
                  )}
                  <span className="text-sage-700 dark:text-sage-300 font-medium hidden lg:block">
                    {session.user.name}
                  </span>
                </motion.div>

                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-sage-200 dark:border-sage-700 overflow-hidden"
                    >
                      <Link
                        href={`/user/${session.user.name}`}
                        onClick={() => setShowUserMenu(false)}
                      >
                        <div className="px-4 py-3 hover:bg-sage-100 dark:hover:bg-sage-900/30 flex items-center gap-3 cursor-pointer border-b border-sage-200 dark:border-sage-700 text-sage-800 dark:text-white transition-colors">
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
                        onClick={() => setShowUserMenu(false)}
                      >
                        <div className="px-4 py-3 hover:bg-sage-100 dark:hover:bg-sage-900/30 flex items-center gap-3 cursor-pointer text-sage-800 dark:text-white transition-colors">
                          <FaUser className="text-sage-600 dark:text-sage-300" />
                          <span>
                            {(session.user as any).role === "admin"
                              ? "Admin Panel"
                              : "Dashboard"}
                          </span>
                        </div>
                      </Link>
                      <Link
                        href="/settings"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <div className="px-4 py-3 hover:bg-sage-100 dark:hover:bg-sage-900/30 flex items-center gap-3 cursor-pointer text-sage-800 dark:text-white transition-colors">
                          <FaUser className="text-sage-600 dark:text-sage-300" />
                          <span>Settings</span>
                        </div>
                      </Link>
                      <Link
                        href="/create-post"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <div className="px-4 py-3 hover:bg-sage-100 dark:hover:bg-sage-900/30 flex items-center gap-3 cursor-pointer text-sage-800 dark:text-white border-b border-sage-200 dark:border-sage-700 transition-colors">
                          <FaPlus className="text-sage-600 dark:text-sage-300" />
                          <span>Create Post</span>
                        </div>
                      </Link>
                      <div
                        onClick={() => {
                          setShowUserMenu(false);
                          signOut({ callbackUrl: "/" });
                        }}
                        className="px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-3 cursor-pointer text-red-600 dark:text-red-400 transition-colors"
                      >
                        <FaSignOutAlt />
                        <span>Logout</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-2 lg:gap-3">
                <Link href="/login">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 lg:px-6 py-2 lg:py-2.5 bg-gradient-to-r from-[#778873] to-[#5f6f5a] hover:from-[#5f6f5a] hover:to-[#4a5545] text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all text-sm lg:text-base"
                  >
                    Login
                  </motion.button>
                </Link>
                <Link href="/signup">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 lg:px-6 py-2 lg:py-2.5 border-2 border-[#778873] text-[#778873] dark:text-[#a8b8a3] hover:bg-[#778873] hover:text-white dark:hover:bg-[#778873] dark:hover:text-white rounded-lg font-semibold transition-all text-sm lg:text-base"
                  >
                    Sign Up
                  </motion.button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="p-2 text-sage hover:bg-sage-100 dark:hover:bg-sage-900/30 rounded-lg transition-colors"
            >
              {showMobileMenu ? (
                <FaTimes className="text-2xl" />
              ) : (
                <FaBars className="text-2xl" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-gray-900 border-t border-sage-200 dark:border-sage-700 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              <Link
                href="/"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-sage-100 dark:hover:bg-sage-900/30 rounded-lg transition-colors text-sage-800 dark:text-sage-200"
              >
                <FaHome className="text-sage-600 dark:text-sage-300" />
                <span className="font-medium">Home</span>
              </Link>

              <Link
                href="/search"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-sage-100 dark:hover:bg-sage-900/30 rounded-lg transition-colors text-sage-800 dark:text-sage-200"
              >
                <FaSearch className="text-sage-600 dark:text-sage-300" />
                <span className="font-medium">Search</span>
              </Link>

              {status === "authenticated" && session?.user ? (
                <>
                  <Link
                    href={`/user/${session.user.name}`}
                    onClick={() => setShowMobileMenu(false)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-sage-100 dark:hover:bg-sage-900/30 rounded-lg transition-colors text-sage-800 dark:text-sage-200"
                  >
                    <FaUserCircle className="text-sage-600 dark:text-sage-300" />
                    <span className="font-medium">My Profile</span>
                  </Link>

                  <Link
                    href={
                      (session.user as any).role === "admin"
                        ? "/admin"
                        : "/dashboard"
                    }
                    onClick={() => setShowMobileMenu(false)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-sage-100 dark:hover:bg-sage-900/30 rounded-lg transition-colors text-sage-800 dark:text-sage-200"
                  >
                    <FaUser className="text-sage-600 dark:text-sage-300" />
                    <span className="font-medium">
                      {(session.user as any).role === "admin"
                        ? "Admin Panel"
                        : "Dashboard"}
                    </span>
                  </Link>

                  <Link
                    href="/create-post"
                    onClick={() => setShowMobileMenu(false)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-sage-100 dark:hover:bg-sage-900/30 rounded-lg transition-colors text-sage-800 dark:text-sage-200"
                  >
                    <FaPlus className="text-sage-600 dark:text-sage-300" />
                    <span className="font-medium">Create Post</span>
                  </Link>

                  <div className="border-t border-sage-200 dark:border-sage-700 my-2"></div>

                  <button
                    onClick={() => {
                      setShowMobileMenu(false);
                      signOut({ callbackUrl: "/" });
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors text-red-600 dark:text-red-400"
                  >
                    <FaSignOutAlt />
                    <span className="font-medium">Logout</span>
                  </button>
                </>
              ) : (
                <div className="space-y-2 pt-2">
                  <Link
                    href="/login"
                    onClick={() => setShowMobileMenu(false)}
                    className="block"
                  >
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-6 py-3 bg-gradient-to-r from-[#778873] to-[#5f6f5a] text-white rounded-lg font-semibold shadow-lg text-center"
                    >
                      Login
                    </motion.button>
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setShowMobileMenu(false)}
                    className="block"
                  >
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-6 py-3 border-2 border-[#778873] text-[#778873] dark:text-[#a8b8a3] rounded-lg font-semibold text-center"
                    >
                      Sign Up
                    </motion.button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
