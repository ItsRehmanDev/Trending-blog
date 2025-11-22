'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface TagCloudProps {
  tags: string[];
}

export default function TagCloud({ tags }: TagCloudProps) {
  const [positions, setPositions] = useState<any[]>([]);

  useEffect(() => {
    const newPositions = tags.map((_, i) => ({
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      size: Math.random() * 1.5 + 0.8,
      rotation: Math.random() * 360,
      duration: Math.random() * 10 + 10,
    }));
    setPositions(newPositions);
  }, [tags]);

  return (
    <div className="relative w-full h-96 overflow-hidden rounded-xl bg-gradient-sage p-8">
      {tags.map((tag, index) => (
        <motion.div
          key={tag}
          className="absolute tag-cloud-item px-4 py-2 bg-white/80 dark:bg-gray-800/80 rounded-full font-semibold cursor-pointer backdrop-blur-sm"
          style={{
            left: `${positions[index]?.x}%`,
            top: `${positions[index]?.y}%`,
            fontSize: `${positions[index]?.size}rem`,
          }}
          animate={{
            x: [0, 20, -10, 0],
            y: [0, -20, 10, 0],
            rotate: [0, positions[index]?.rotation || 0, 0],
          }}
          transition={{
            duration: positions[index]?.duration || 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileHover={{ scale: 1.2, zIndex: 10 }}
        >
          {tag}
        </motion.div>
      ))}
    </div>
  );
}
