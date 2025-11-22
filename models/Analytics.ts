import mongoose, { Schema, model, models } from 'mongoose';

export interface IAnalytics {
  _id: string;
  post: mongoose.Types.ObjectId;
  date: Date;
  views: number;
  uniqueViews: number;
  avgReadTime: number;
  completionRate: number;
  bounceRate: number;
  interactions: {
    likes: number;
    shares: number;
    comments: number;
  };
  sources: {
    direct: number;
    social: number;
    search: number;
    referral: number;
  };
  devices: {
    mobile: number;
    desktop: number;
    tablet: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const AnalyticsSchema = new Schema<IAnalytics>(
  {
    post: {
      type: Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    views: {
      type: Number,
      default: 0,
    },
    uniqueViews: {
      type: Number,
      default: 0,
    },
    avgReadTime: {
      type: Number,
      default: 0,
    },
    completionRate: {
      type: Number,
      default: 0,
    },
    bounceRate: {
      type: Number,
      default: 0,
    },
    interactions: {
      likes: { type: Number, default: 0 },
      shares: { type: Number, default: 0 },
      comments: { type: Number, default: 0 },
    },
    sources: {
      direct: { type: Number, default: 0 },
      social: { type: Number, default: 0 },
      search: { type: Number, default: 0 },
      referral: { type: Number, default: 0 },
    },
    devices: {
      mobile: { type: Number, default: 0 },
      desktop: { type: Number, default: 0 },
      tablet: { type: Number, default: 0 },
    },
  },
  {
    timestamps: true,
  }
);

AnalyticsSchema.index({ post: 1, date: -1 });
AnalyticsSchema.index({ date: -1 });

export default models.Analytics || model<IAnalytics>('Analytics', AnalyticsSchema);
