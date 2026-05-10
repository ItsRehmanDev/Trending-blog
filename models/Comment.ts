import mongoose, { Schema, model, models } from 'mongoose';

export interface IComment {
  _id: string;
  post: mongoose.Types.ObjectId;
  author: mongoose.Types.ObjectId;
  content: string;
  reactions: {
    like: number;
    love: number;
    laugh: number;
    wow: number;
    sad: number;
    angry: number;
  };
  parentComment?: mongoose.Types.ObjectId;
  replies: mongoose.Types.ObjectId[];
  isEdited: boolean;
  likedBy?: mongoose.Types.ObjectId[];
  reports?: {
    user: mongoose.Types.ObjectId;
    reason: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const CommentSchema = new Schema<IComment>(
  {
    post: {
      type: Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    content: {
      type: String,
      required: true,
      maxlength: 2000,
    },
    reactions: {
      like: { type: Number, default: 0 },
      love: { type: Number, default: 0 },
      laugh: { type: Number, default: 0 },
      wow: { type: Number, default: 0 },
      sad: { type: Number, default: 0 },
      angry: { type: Number, default: 0 },
    },
    likedBy: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    reports: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        reason: { type: String, default: "" },
      },
    ],
    parentComment: {
      type: Schema.Types.ObjectId,
      ref: 'Comment',
    },
    replies: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Comment',
      },
    ],
    isEdited: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

CommentSchema.index({ post: 1, createdAt: -1 });
CommentSchema.index({ author: 1 });

export default models.Comment || model<IComment>('Comment', CommentSchema);
