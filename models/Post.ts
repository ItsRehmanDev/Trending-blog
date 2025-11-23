import mongoose, { Schema, model, models } from "mongoose";

export interface IPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  thumbnail: string;
  author: mongoose.Types.ObjectId;
  category: mongoose.Types.ObjectId;
  tags: string[];
  metaDescription: string;
  metaKeywords: string[];
  status: "draft" | "published" | "scheduled";
  approved: boolean;
  reviewed?: boolean;
  approvedBy?: mongoose.Types.ObjectId;
  approvedAt?: Date;
  scheduledFor?: Date;
  views: number;
  likes: number;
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
    thumbnail: {
      type: String,
      required: true,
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
      enum: ["draft", "published", "scheduled"],
      default: "draft",
    },
    approved: {
      type: Boolean,
      default: false,
    },
    reviewed: {
      type: Boolean,
      default: false,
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
  }
);

PostSchema.index({ status: 1, publishedAt: -1 });
PostSchema.index({ category: 1 });
PostSchema.index({ tags: 1 });
PostSchema.index({ views: -1 });
PostSchema.index({ createdAt: -1 });

export default models.Post || model<IPost>("Post", PostSchema);
