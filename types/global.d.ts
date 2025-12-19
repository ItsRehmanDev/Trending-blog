import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: "admin" | "user";
      avatar?: string;
      username: string;
      badges?: string[];
    };
  }

  interface User {
    id: string;
    email: string;
    name: string;
    role: "admin" | "user";
    avatar?: string;
    username: string;
    badges?: string[];
  }

  interface JWT {
    id: string;
    role: "admin" | "user";
    avatar?: string;
    username: string;
    badges?: string[];
  }
}

declare global {
  var mongoose: {
    conn: typeof import("mongoose") | null;
    promise: Promise<typeof import("mongoose")> | null;
  };

  namespace NodeJS {
    interface ProcessEnv {
      MONGODB_URI: string;
      JWT_SECRET: string;
      NEXTAUTH_SECRET: string;
      NEXTAUTH_URL: string;
      NEXT_PUBLIC_API_URL: string;
      NODE_ENV: "development" | "production" | "test";
    }
  }
}

export {};
