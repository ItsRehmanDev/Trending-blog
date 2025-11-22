'use client';

import { motion } from 'framer-motion';
import { FaTrophy, FaStar, FaFire, FaBolt } from 'react-icons/fa';

interface UserBadgesProps {
  badges: string[];
}

const badgeConfig: { [key: string]: { icon: JSX.Element; color: string; description: string } } = {
  'Active Reader': {
    icon: <FaTrophy />,
    color: '#FFD700',
    description: 'Read 50+ posts',
  },
  'Fast Reader': {
    icon: <FaBolt />,
    color: '#FF6B6B',
    description: 'Average reading speed > 300 WPM',
  },
  'Comment King': {
    icon: <FaStar />,
    color: '#4ECDC4',
    description: 'Posted 100+ comments',
  },
  'Trending Hunter': {
    icon: <FaFire />,
    color: '#FF8C42',
    description: 'Always first to read trending posts',
  },
};

export default function UserBadges({ badges }: UserBadgesProps) {
  return (
    <div className="flex flex-wrap gap-4">
      {badges.map((badge, index) => {
        const config = badgeConfig[badge] || {
          icon: <FaStar />,
          color: '#778873',
          description: badge,
        };

        return (
          <motion.div
            key={badge}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: index * 0.1, type: 'spring' }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="badge-glow group relative"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl cursor-pointer"
              style={{ backgroundColor: config.color }}
            >
              {config.icon}
            </div>

            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-black text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              <div className="font-bold">{badge}</div>
              <div className="text-xs">{config.description}</div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
