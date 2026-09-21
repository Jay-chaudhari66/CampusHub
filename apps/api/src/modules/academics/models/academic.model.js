import mongoose from "mongoose";

const academicSchema = new mongoose.Schema(
  {
    university: {
      type: String,
      required: true,
      trim: true,
    },

    college: {
      type: String,
      required: true,
      trim: true,
    },

    department: {
      type: String,
      required: true,
      trim: true,
    },

    degree: {
      type: String,
      required: true,
      trim: true,
    },

    semesters: {
      type: Number,
      required: true,
      min: 1,
      max: 12,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Academic = mongoose.model(
  "Academic",
  academicSchema,
);

export default Academic;