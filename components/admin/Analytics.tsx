"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import {
  FaEye,
  FaHeart,
  FaComment,
  FaArrowUp,
  FaChartLine,
} from "react-icons/fa";

export default function Analytics() {
  const [analytics, setAnalytics] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalViews: 0,
    totalLikes: 0,
    totalComments: 0,
    totalPosts: 0,
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [analyticsRes, postsRes] = await Promise.all([
        fetch("/api/analytics"),
        fetch("/api/posts?limit=100"),
      ]);

      const analyticsData = await analyticsRes.json();
      const postsData = await postsRes.json();

      setAnalytics(analyticsData);

      const totalViews = postsData.posts.reduce(
        (sum: number, post: any) => sum + post.views,
        0
      );
      const totalLikes = postsData.posts.reduce(
        (sum: number, post: any) => sum + post.likes,
        0
      );

      setStats({
        totalViews,
        totalLikes,
        totalComments: 0,
        totalPosts: postsData.posts.length,
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
    }
  };

  const statCards = [
    {
      label: "Total Views",
      value: stats.totalViews,
      icon: <FaEye />,
      color: "#778873",
    },
    {
      label: "Total Likes",
      value: stats.totalLikes,
      icon: <FaHeart />,
      color: "#A1BC98",
    },
    {
      label: "Total Posts",
      value: stats.totalPosts,
      icon: <FaChartLine />,
      color: "#D2DCB6",
    },
    {
      label: "Comments",
      value: stats.totalComments,
      icon: <FaComment />,
      color: "#F1F3E0",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">Analytics Dashboard</h2>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="p-6 hover-lift">
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white text-2xl"
                  style={{ backgroundColor: stat.color }}
                >
                  {stat.icon}
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-2">
                {stat.value.toLocaleString()}
              </h3>
              <p className="text-muted-foreground">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Heatmap Placeholder */}
      <Card className="p-8">
        <h3 className="text-2xl font-bold mb-6">Content Heatmap</h3>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 28 }).map((_, i) => {
            const intensity = Math.random();
            return (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.02 }}
                whileHover={{ scale: 1.2 }}
                className="heatmap-cell aspect-square rounded-lg cursor-pointer"
                style={{
                  backgroundColor: `rgba(119, 136, 115, ${intensity})`,
                }}
                title={`${Math.floor(intensity * 100)} views`}
              />
            );
          })}
        </div>
        <div className="flex items-center justify-between mt-6 text-sm text-muted-foreground">
          <span>Less</span>
          <div className="flex gap-1">
            {[0.2, 0.4, 0.6, 0.8, 1].map((opacity) => (
              <div
                key={opacity}
                className="w-4 h-4 rounded"
                style={{ backgroundColor: `rgba(119, 136, 115, ${opacity})` }}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </Card>
    </div>
  );
}
