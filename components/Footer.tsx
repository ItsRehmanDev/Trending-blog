"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaBlog,
  FaGithub,
  FaTwitter,
  FaLinkedin,
  FaHeart,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-primary-700 to-primary-800 dark:from-primary-800 dark:to-primary-900 text-white mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 mb-3 sm:mb-4 cursor-pointer"
              >
                <FaBlog className="text-2xl sm:text-3xl text-primary-100" />
                <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-white via-primary-50 to-primary-100 bg-clip-text text-transparent">
                  TrendingBlog
                </span>
              </motion.div>
            </Link>
            <p className="text-primary-100 text-sm mb-3 sm:mb-4 max-w-xs">
              Experience the future of blogging with modern design and powerful
              features.
            </p>
            <div className="flex gap-3 sm:gap-4">
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-100 hover:text-white transition-colors"
              >
                <FaGithub className="text-xl sm:text-2xl" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-100 hover:text-white transition-colors"
              >
                <FaTwitter className="text-xl sm:text-2xl" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-100 hover:text-white transition-colors"
              >
                <FaLinkedin className="text-xl sm:text-2xl" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-white">
              Quick Links
            </h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm sm:text-base text-primary-100 hover:text-white transition-colors inline-block"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/search"
                  className="text-sm sm:text-base text-primary-100 hover:text-white transition-colors inline-block"
                >
                  Search
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-sm sm:text-base text-primary-100 hover:text-white transition-colors inline-block"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/create-post"
                  className="text-sm sm:text-base text-primary-100 hover:text-white transition-colors inline-block"
                >
                  Create Post
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-white">
              Categories
            </h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <Link
                  href="/category/technology"
                  className="text-sm sm:text-base text-primary-100 hover:text-white transition-colors inline-block"
                >
                  Technology
                </Link>
              </li>
              <li>
                <Link
                  href="/category/design"
                  className="text-sm sm:text-base text-primary-100 hover:text-white transition-colors inline-block"
                >
                  Design
                </Link>
              </li>
              <li>
                <Link
                  href="/category/development"
                  className="text-sm sm:text-base text-primary-100 hover:text-white transition-colors inline-block"
                >
                  Development
                </Link>
              </li>
              <li>
                <Link
                  href="/category/poetry"
                  className="text-sm sm:text-base text-primary-100 hover:text-white transition-colors inline-block"
                >
                  Poetry
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-white">
              About
            </h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm sm:text-base text-primary-100 hover:text-white transition-colors inline-block"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm sm:text-base text-primary-100 hover:text-white transition-colors inline-block"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm sm:text-base text-primary-100 hover:text-white transition-colors inline-block"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm sm:text-base text-primary-100 hover:text-white transition-colors inline-block"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-600 mt-6 sm:mt-8 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
          <p className="text-primary-100 text-xs sm:text-sm text-center sm:text-left">
            © {currentYear} TrendingBlog. All rights reserved.
          </p>
          <p className="text-primary-100 text-xs sm:text-sm flex items-center gap-1">
            Made with <FaHeart className="text-red-400" /> by TrendingBlog Team
          </p>
        </div>
      </div>
    </footer>
  );
}
