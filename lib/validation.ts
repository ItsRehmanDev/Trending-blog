// API validation schemas
export const schemas = {
  // User registration validation
  register: {
    username: {
      required: true,
      minLength: 3,
      maxLength: 30,
      pattern: /^[a-zA-Z0-9_-]+$/,
      message:
        "Username must be 3-30 characters and contain only letters, numbers, underscores, and hyphens",
    },
    email: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Invalid email format",
    },
    password: {
      required: true,
      minLength: 6,
      message: "Password must be at least 6 characters",
    },
  },

  // Post creation validation
  post: {
    title: {
      required: true,
      minLength: 10,
      maxLength: 200,
      message: "Title must be between 10 and 200 characters",
    },
    content: {
      required: true,
      minLength: 100,
      message: "Content must be at least 100 characters",
    },
    category: {
      required: true,
      message: "Category is required",
    },
    thumbnail: {
      required: true,
      message: "Thumbnail image is required",
    },
  },

  // Comment validation
  comment: {
    content: {
      required: true,
      minLength: 1,
      maxLength: 1000,
      message: "Comment must be between 1 and 1000 characters",
    },
  },
};

// Validation helper function
export const validate = (
  data: any,
  schema: any
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  for (const [field, rules] of Object.entries(schema)) {
    const value = data[field];
    const fieldRules = rules as any;

    if (fieldRules.required && !value) {
      errors.push(`${field} is required`);
      continue;
    }

    if (value) {
      if (fieldRules.minLength && value.length < fieldRules.minLength) {
        errors.push(fieldRules.message || `${field} is too short`);
      }

      if (fieldRules.maxLength && value.length > fieldRules.maxLength) {
        errors.push(fieldRules.message || `${field} is too long`);
      }

      if (fieldRules.pattern && !fieldRules.pattern.test(value)) {
        errors.push(fieldRules.message || `${field} format is invalid`);
      }
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
