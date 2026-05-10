import mongoose, { Schema, model, models } from "mongoose";

export interface IBookmark {
  _id: string;
  user: mongoose.Types.ObjectId;
  post: mongoose.Types.ObjectId;
  createdAt: Date;
}

const BookmarkSchema = new Schema<IBookmark>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    post: {
      type: Schema.Types.ObjectId,
      ref: "Post",
      required: true,
      index: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

BookmarkSchema.index({ user: 1, post: 1 }, { unique: true });

export default models.Bookmark || model<IBookmark>("Bookmark", BookmarkSchema);
