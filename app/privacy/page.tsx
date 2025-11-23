"use client";

import { motion } from "framer-motion";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 text-gradient">
            Privacy Policy
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 sm:mb-12">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="prose prose-sage dark:prose-invert max-w-none">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                Information We Collect
              </h2>
              <p className="text-sage-700 dark:text-sage-300 mb-4">
                We collect information you provide directly to us, including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sage-700 dark:text-sage-300">
                <li>Name and email address when you create an account</li>
                <li>Profile information and bio</li>
                <li>Content you post, including blog posts and comments</li>
                <li>Communications between you and TrendingBlog</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                How We Use Your Information
              </h2>
              <p className="text-sage-700 dark:text-sage-300 mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sage-700 dark:text-sage-300">
                <li>Provide, maintain, and improve our services</li>
                <li>Send you technical notices and support messages</li>
                <li>Respond to your comments and questions</li>
                <li>Monitor and analyze trends, usage, and activities</li>
                <li>Detect, prevent, and address technical issues</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                Information Sharing
              </h2>
              <p className="text-sage-700 dark:text-sage-300">
                We do not share your personal information with third parties
                except:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sage-700 dark:text-sage-300 mt-4">
                <li>With your consent</li>
                <li>To comply with legal obligations</li>
                <li>To protect our rights and prevent fraud</li>
                <li>With service providers who assist our operations</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                Data Security
              </h2>
              <p className="text-sage-700 dark:text-sage-300">
                We take reasonable measures to protect your information from
                unauthorized access, use, or disclosure. However, no internet
                transmission is completely secure, and we cannot guarantee
                absolute security.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                Your Rights
              </h2>
              <p className="text-sage-700 dark:text-sage-300 mb-4">
                You have the right to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sage-700 dark:text-sage-300">
                <li>Access and update your personal information</li>
                <li>Delete your account and associated data</li>
                <li>Opt-out of marketing communications</li>
                <li>Request a copy of your data</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                Contact Us
              </h2>
              <p className="text-sage-700 dark:text-sage-300">
                If you have questions about this Privacy Policy, please contact
                us at{" "}
                <a
                  href="mailto:privacy@trendingblog.com"
                  className="text-sage-600 dark:text-sage-400 hover:underline"
                >
                  privacy@trendingblog.com
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
