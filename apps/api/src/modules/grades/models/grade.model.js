import mongoose from "mongoose";

const gradeSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    internalMarks: {
      type: Number,
      min: 0,
      max: 20,
      default: null,
    },

    externalMarks: {
      type: Number,
      min: 0,
      max: 80,
      default: null,
    },

    totalMarks: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },

    grade: {
      type: String,
      trim: true,
      uppercase: true,
      default: "",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

gradeSchema.index(
  {
    student: 1,
    course: 1,
  },
  {
    unique: true,
  },
);

const Grade = mongoose.model(
  "Grade",
  gradeSchema,
);

export default Grade;
