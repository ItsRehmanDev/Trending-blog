import mongoose, { Schema, model, models } from "mongoose";

export interface IPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  summary: string; // Summary for summary mode
  story_version: string; // Story version for story mode
  thumbnail_url: string; // Publicly served thumbnail
  author: mongoose.Types.ObjectId;
  category: mongoose.Types.ObjectId;
  tags: string[];
  metaDescription: string;
  metaKeywords: string[];
  status: "pending" | "approved" | "rejected"; // Moderation workflow
  rejection_reason?: string; // Reason for rejection
  reviewed?: boolean;
  approvedBy?: mongoose.Types.ObjectId;
  approvedAt?: Date;
  scheduledFor?: Date;
  views: number;
  likes: number;
  comments_count: number; // Track comment count
  bookmarks_count?: number;
  readingTime: number;
  aiSummary?: string;
  audioVersion?: string;
  featured: boolean;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
  createdAt: Date;
  updatedAt: Date;
  publishedAt?: Date;
}

const PostSchema = new Schema<IPost>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    content: {
      type: String,
      required: true,
    },
    excerpt: {
      type: String,
      maxlength: 500,
    },
    summary: {
      type: String,
      default: "",
      maxlength: 800,
    },
    story_version: {
      type: String,
      default: "",
    },
    thumbnail_url: {
      type: String,
      required: true,
      index: true,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    metaDescription: {
      type: String,
      maxlength: 160,
    },
    metaKeywords: [
      {
        type: String,
      },
    ],
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    reviewed: {
      type: Boolean,
      default: false,
    },
    rejection_reason: {
      type: String,
      default: "",
      maxlength: 500,
    },
    approvedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    approvedAt: {
      type: Date,
    },
    scheduledFor: {
      type: Date,
    },
    views: {
      type: Number,
      default: 0,
    },
    likes: {
      type: Number,
      default: 0,
    },
    bookmarks_count: {
      type: Number,
      default: 0,
    },
    comments_count: {
      type: Number,
      default: 0,
    },
    readingTime: {
      type: Number,
      default: 0,
    },
    aiSummary: {
      type: String,
    },
    audioVersion: {
      type: String,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    seo: {
      title: {
        type: String,
        maxlength: 60,
      },
      description: {
        type: String,
        maxlength: 160,
      },
      keywords: [String],
      ogImage: {
        type: String,
      },
    },
    publishedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

// Keep thumbnail & thumbnail_url in sync for backward compatibility
PostSchema.pre("save", function (next) {
  if ((this as any).thumbnail_url && !(this as any).thumbnail) {
    (this as any).thumbnail = (this as any).thumbnail_url;
  }
  if ((this as any).thumbnail && !(this as any).thumbnail_url) {
    (this as any).thumbnail_url = (this as any).thumbnail;
  }
  next();
});

PostSchema.index({ status: 1, publishedAt: -1 });
PostSchema.index({ category: 1 });
PostSchema.index({ tags: 1 });
PostSchema.index({ views: -1 });
PostSchema.index({ createdAt: -1 });

export default models.Post || model<IPost>("Post", PostSchema);
