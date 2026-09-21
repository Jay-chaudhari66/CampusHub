import mongoose from "mongoose";

const clubSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },

    category: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    logo: {
      type: String,
      trim: true,
      default: "",
    },

    facultyCoordinator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: [
        "active",
        "inactive",
      ],
      default: "active",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

clubSchema.index({
  name: 1,
});

clubSchema.index({
  category: 1,
});

clubSchema.index({
  status: 1,
});

const Club = mongoose.model(
  "Club",
  clubSchema,
);

export default Club;