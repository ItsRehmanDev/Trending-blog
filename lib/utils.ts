import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const comparePassword = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};

export const generateToken = (userId: string): string => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
};

export const verifyToken = (token: string): { userId: string } | null => {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string };
  } catch {
    return null;
  }
};

export const calculateReadingTime = (content: string): number => {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return minutes;
};

export const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
};

export const generateExcerpt = (content: string, length: number = 160): string => {
  const text = content.replace(/<[^>]*>/g, '').trim();
  return text.length > length ? text.substring(0, length) + '...' : text;
};

export const extractKeywords = (content: string): string[] => {
  const text = content.toLowerCase().replace(/<[^>]*>/g, '');
  const words = text.split(/\s+/);
  const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'is', 'was', 'are', 'were', 'be', 'been', 'being']);
  
  const wordFreq = new Map<string, number>();
  words.forEach(word => {
    if (word.length > 3 && !stopWords.has(word)) {
      wordFreq.set(word, (wordFreq.get(word) || 0) + 1);
    }
  });

  return Array.from(wordFreq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word]) => word);
};

export const generateAISummary = (content: string): string => {
  // Simplified AI summary - in production, use actual AI API
  const sentences = content
    .replace(/<[^>]*>/g, '')
    .split(/[.!?]+/)
    .filter(s => s.trim().length > 20);
  
  const summary = sentences.slice(0, 3).join('. ');
  return summary + '.';
};

export const autoSuggestCategory = (content: string, categories: any[]): string => {
  const keywords = extractKeywords(content);
  let bestMatch = categories[0]?.name || 'General';
  let maxScore = 0;

  categories.forEach(category => {
    const categoryWords = category.name.toLowerCase().split(/\s+/);
    let score = 0;
    
    categoryWords.forEach((word: string) => {
      if (keywords.includes(word)) {
        score += 2;
      }
    });

    if (score > maxScore) {
      maxScore = score;
      bestMatch = category.name;
    }
  });

  return bestMatch;
};

export const awardBadge = (user: any): string[] => {
  const badges: string[] = [...user.badges];
  
  if (user.readingStats.totalPosts >= 50 && !badges.includes('Active Reader')) {
    badges.push('Active Reader');
  }
  
  if (user.readingStats.averageSpeed > 300 && !badges.includes('Fast Reader')) {
    badges.push('Fast Reader');
  }
  
  // Add more badge logic here
  
  return badges;
};
