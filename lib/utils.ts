import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// Retrieve JWT secret safely, failing securely if it is missing
// Avoids top-level Error throws so it doesn't crash client-side code where process.env is incomplete
const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("CRITICAL SECURITY ERROR: JWT_SECRET environment variable is missing.");
  }
  return secret;
};

// Input ko sanitize karta hai - XSS attacks se bachne ke liye
export const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>]/g, "");
};

// Email format check karta hai
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password ki strength check karta hai
// Kam se kam 8 characters aur uppercase letter chahiye
export const isStrongPassword = (
  password: string,
): { isValid: boolean; message?: string } => {
  if (password.length < 8) {
    return {
      isValid: false,
      message: "Password must be at least 8 characters long",
    };
  }
  if (!/[A-Z]/.test(password)) {
    return {
      isValid: false,
      message: "Password must contain at least one uppercase letter",
    };
  }
  return { isValid: true };
};

// Yeh function user ke password ko hash karta hai
// Bcrypt library security ke liye password ko encrypt karti hai
// 12 rounds of salting se strong encryption hoti hai
export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(password, salt);
};

// Password comparison - plain password ko hashed password se compare karo
export const comparePassword = async (
  password: string,
  hashedPassword: string,
): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};

// JWT token generation with better payload
export const generateToken = (
  userId: string,
  role: string = "user",
): string => {
  return jwt.sign(
    {
      userId,
      role,
      iat: Math.floor(Date.now() / 1000),
    },
    getJwtSecret(),
    { expiresIn: "7d" },
  );
};

export const verifyToken = (
  token: string,
): { userId: string; role?: string } | null => {
  try {
    const decoded = jwt.verify(token, getJwtSecret()) as {
      userId: string;
      role?: string;
    };
    return decoded;
  } catch (error) {
    console.error("Token verification failed:", error);
    return null;
  }
};

// Reading time calculate karta hai - article padhne mein kitna waqt lagega
// 200 words per minute ki average speed assume karta hai
export const calculateReadingTime = (content: string): number => {
  const wordsPerMinute = 200;
  // HTML tags ko remove karo, sirf text rakhein
  const text = content.replace(/<[^>]*>/g, "").trim();
  // Words ko count karo
  const words = text.split(/\s+/).length;
  // Minutes mein convert karo
  const minutes = Math.ceil(words / wordsPerMinute);
  // Minimum 1 minute return karo
  return Math.max(1, minutes);
};

// Title se URL-friendly slug banata hai
// Special characters ko remove karke hyphens se replace karta hai
export const generateSlug = (title: string): string => {
  return title
    .toLowerCase() // Sab lowercase mein convert karo
    .trim() // Extra spaces hata do
    .normalize("NFD") // Unicode normalization
    .replace(/[\u0300-\u036f]/g, "") // Accents remove karo
    .replace(/[^\w\s-]/g, "") // Sirf words, spaces aur hyphens rakhein
    .replace(/\s+/g, "-") // Spaces ko hyphens se replace karo
    .replace(/-+/g, "-") // Multiple hyphens ko single mein convert karo
    .replace(/^-+|-+$/g, ""); // Start aur end ke hyphens remove karo
};

// Content se chhota excerpt (summary) banata hai
// Meta description aur previews ke liye use hota hai
export const generateExcerpt = (
  content: string,
  length: number = 160, // Default 160 characters (SEO best practice)
): string => {
  // HTML tags aur extra spaces remove karo
  const text = content
    .replace(/<[^>]*>/g, "") // HTML tags hata do
    .replace(/&nbsp;/g, " ") // Non-breaking spaces ko normal spaces mein convert karo
    .replace(/\s+/g, " ") // Multiple spaces ko single space mein
    .trim();

  // Agar text already chhota hai toh wahi return karo
  if (text.length <= length) return text;

  // Text ko specified length par truncate karo
  const truncated = text.substring(0, length);
  // Aakhri complete word par cut karo (better readability)
  const lastSpace = truncated.lastIndexOf(" ");

  return lastSpace > 0
    ? truncated.substring(0, lastSpace) + "..." // Last space par cut karo
    : truncated + "..."; // Agar space nahi mila toh wahi truncate karo
};

export const extractKeywords = (content: string): string[] => {
  const text = content.toLowerCase().replace(/<[^>]*>/g, "");
  const words = text.split(/\s+/);

  const stopWords = new Set([
    "the",
    "a",
    "an",
    "and",
    "or",
    "but",
    "in",
    "on",
    "at",
    "to",
    "for",
    "of",
    "with",
    "is",
    "was",
    "are",
    "were",
    "be",
    "been",
    "being",
    "this",
    "that",
    "these",
    "those",
    "i",
    "you",
    "he",
    "she",
    "it",
    "we",
    "they",
    "what",
    "which",
    "who",
    "when",
    "where",
    "why",
    "how",
    "can",
    "will",
    "would",
    "could",
    "should",
    "may",
    "might",
    "must",
  ]);

  const wordFreq = new Map<string, number>();
  words.forEach((word) => {
    const cleanWord = word.replace(/[^\w]/g, "");
    if (cleanWord.length > 3 && !stopWords.has(cleanWord)) {
      wordFreq.set(cleanWord, (wordFreq.get(cleanWord) || 0) + 1);
    }
  });

  return Array.from(wordFreq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word]) => word);
};

export const generateAISummary = (content: string): string => {
  const text = content.replace(/<[^>]*>/g, "");
  const sentences = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20);

  if (sentences.length === 0) return "No summary available.";

  const summary = sentences.slice(0, 3).join(". ");
  return summary + ".";
};

export const autoSuggestCategory = (
  content: string,
  categories: any[],
): string => {
  const keywords = extractKeywords(content);
  let bestMatch = categories[0]?.name || "General";
  let maxScore = 0;

  categories.forEach((category) => {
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

  if (user.readingStats.totalPosts >= 50 && !badges.includes("Active Reader")) {
    badges.push("Active Reader");
  }

  if (user.readingStats.averageSpeed > 300 && !badges.includes("Fast Reader")) {
    badges.push("Fast Reader");
  }

  return badges;
};

// Date formatting
export const formatDate = (date: Date | string): string => {
  const d = new Date(date);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - d.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
};

// File size formatting
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
};

// Debounce function
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number,
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Throttle function
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number,
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// URL validation
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Truncate text
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

// Copy to clipboard
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};
