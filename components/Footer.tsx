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
    <footer className="bg-gradient-to-br from-primary-700 to-primary-800 dark:from-primary-800 dark:to-primary-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <Link href="/">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 mb-4 cursor-pointer"
              >
                <FaBlog className="text-3xl text-primary-100" />
                <span className="text-2xl font-bold">NextGen Blog</span>
              </motion.div>
            </Link>
            <p className="text-primary-100 text-sm mb-4">
              Experience the future of blogging with modern design and powerful
              features.
            </p>
            <div className="flex gap-4">
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-100 hover:text-white transition-colors"
              >
                <FaGithub className="text-2xl" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-100 hover:text-white transition-colors"
              >
                <FaTwitter className="text-2xl" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-100 hover:text-white transition-colors"
              >
                <FaLinkedin className="text-2xl" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-primary-100 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/search"
                  className="text-primary-100 hover:text-white transition-colors"
                >
                  Search
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-primary-100 hover:text-white transition-colors"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/create-post"
                  className="text-primary-100 hover:text-white transition-colors"
                >
                  Create Post
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/category/technology"
                  className="text-primary-100 hover:text-white transition-colors"
                >
                  Technology
                </Link>
              </li>
              <li>
                <Link
                  href="/category/design"
                  className="text-primary-100 hover:text-white transition-colors"
                >
                  Design
                </Link>
              </li>
              <li>
                <Link
                  href="/category/development"
                  className="text-primary-100 hover:text-white transition-colors"
                >
                  Development
                </Link>
              </li>
              <li>
                <Link
                  href="/category/poetry"
                  className="text-primary-100 hover:text-white transition-colors"
                >
                  Poetry
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">About</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-primary-100 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-primary-100 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-primary-100 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-primary-100 hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-primary-100 text-sm mb-4 md:mb-0">
            © {currentYear} NextGen Blog. All rights reserved.
          </p>
          <p className="text-primary-100 text-sm flex items-center gap-1">
            Made with <FaHeart className="text-red-400" /> by NextGen Team
          </p>
        </div>
      </div>
    </footer>
  );
}
