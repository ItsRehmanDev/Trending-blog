"use client";

import { motion } from "framer-motion";

export default function TermsPage() {
  return (
    <div className="min-h-screen py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 text-gradient">
            Terms of Service
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 sm:mb-12">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="prose prose-sage dark:prose-invert max-w-none">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                Acceptance of Terms
              </h2>
              <p className="text-sage-700 dark:text-sage-300">
                By accessing and using TrendingBlog, you accept and agree to be
                bound by the terms and provision of this agreement. If you do
                not agree to these terms, please do not use our service.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                User Accounts
              </h2>
              <p className="text-sage-700 dark:text-sage-300 mb-4">
                When you create an account with us, you must provide accurate
                and complete information. You are responsible for:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sage-700 dark:text-sage-300">
                <li>Maintaining the security of your account</li>
                <li>All activities that occur under your account</li>
                <li>Notifying us immediately of any unauthorized use</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                Content Guidelines
              </h2>
              <p className="text-sage-700 dark:text-sage-300 mb-4">
                Users are prohibited from posting content that:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sage-700 dark:text-sage-300">
                <li>Is illegal, harmful, or offensive</li>
                <li>Violates intellectual property rights</li>
                <li>Contains spam or misleading information</li>
                <li>Promotes hatred, violence, or discrimination</li>
                <li>Infringes on the privacy of others</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                Intellectual Property
              </h2>
              <p className="text-sage-700 dark:text-sage-300">
                You retain all rights to the content you post on TrendingBlog.
                By posting content, you grant us a non-exclusive license to use,
                display, and distribute your content on the platform. The
                TrendingBlog platform itself, including its design and features,
                is protected by copyright and other intellectual property laws.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                Termination
              </h2>
              <p className="text-sage-700 dark:text-sage-300">
                We reserve the right to terminate or suspend your account and
                access to the service immediately, without prior notice, for
                conduct that we believe violates these Terms of Service or is
                harmful to other users, us, or third parties.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                Disclaimer
              </h2>
              <p className="text-sage-700 dark:text-sage-300">
                TrendingBlog is provided &quot;as is&quot; without warranties of
                any kind. We do not guarantee that the service will be
                uninterrupted or error-free. We are not responsible for
                user-generated content.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                Changes to Terms
              </h2>
              <p className="text-sage-700 dark:text-sage-300">
                We reserve the right to modify these terms at any time. We will
                notify users of any material changes. Your continued use of the
                service after such modifications constitutes acceptance of the
                updated terms.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-sage-200 dark:border-sage-700">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-sage-800 dark:text-sage-100">
                Contact Information
              </h2>
              <p className="text-sage-700 dark:text-sage-300">
                For questions about these Terms of Service, contact us at{" "}
                <a
                  href="mailto:legal@trendingblog.com"
                  className="text-sage-600 dark:text-sage-400 hover:underline"
                >
                  legal@trendingblog.com
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
