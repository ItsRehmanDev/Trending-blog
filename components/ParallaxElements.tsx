"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function ParallaxElements() {
  const [elements, setElements] = useState<
    Array<{ id: number; left: number; top: number }>
  >([]);

  useEffect(() => {
    setElements(
      Array.from({ length: 5 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
      }))
    );
  }, []);

  if (elements.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none">
      {elements.map((el, i) => (
        <motion.div
          key={el.id}
          className="absolute w-64 h-64 rounded-full bg-sage-light/10"
          style={{
            left: `${el.left}%`,
            top: `${el.top}%`,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
