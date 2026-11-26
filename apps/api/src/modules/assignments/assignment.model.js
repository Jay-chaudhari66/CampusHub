
import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    instructions: {
      type: String,
      trim: true,
      default: "",
    },

    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    faculty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    dueDate: {
      type: Date,
      required: true,
    },

    totalMarks: {
      type: Number,
      required: true,
      min: 1,
    },

    attachment: {
      type: String,
      trim: true,
      default: "",
    },

    status: {
      type: String,
      enum: ["draft", "published", "closed"],
      default: "published",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

assignmentSchema.index({ course: 1, dueDate: 1 });
assignmentSchema.index({ faculty: 1, createdAt: -1 });

const Assignment = mongoose.model(
  "Assignment",
  assignmentSchema,
);

export default Assignment;
