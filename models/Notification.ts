import mongoose, { Schema, model, models } from "mongoose";

export interface INotification {
  _id: string;
  recipient: mongoose.Types.ObjectId; // Jisko notification milegi
  sender: mongoose.Types.ObjectId; // Jisne action kiya
  type:
    | "like"
    | "comment"
    | "reply"
    | "follow"
    | "post_approved"
    | "post_rejected"
    | "new_follower";
  post?: mongoose.Types.ObjectId;
  comment?: mongoose.Types.ObjectId;
  message: string;
  read: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const NotificationSchema = new Schema<INotification>(
  {
    recipient: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, // Fast queries for user notifications
    },
    sender: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: [
        "like",
        "comment",
        "reply",
        "follow",
        "post_approved",
        "post_rejected",
        "new_follower",
      ],
      required: true,
    },
    post: {
      type: Schema.Types.ObjectId,
      ref: "Post",
    },
    comment: {
      type: Schema.Types.ObjectId,
      ref: "Comment",
    },
    message: {
      type: String,
      required: true,
    },
    read: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for fast queries
NotificationSchema.index({ recipient: 1, read: 1 });
NotificationSchema.index({ recipient: 1, createdAt: -1 });

export default models.Notification ||
  model<INotification>("Notification", NotificationSchema);
