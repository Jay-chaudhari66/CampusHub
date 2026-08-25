import mongoose from "mongoose";

import {
  EVENT_CATEGORIES,
  EVENT_STATUS,
} from "../constants/event.constants.js";

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 150,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2000,
    },

    date: {
      type: Date,
      required: true,
    },

    startTime: {
      type: String,
      required: true,
      trim: true,
    },

    endTime: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },

    category: {
      type: String,
      enum: Object.values(EVENT_CATEGORIES),
      default: EVENT_CATEGORIES.OTHER,
    },

    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: Object.values(EVENT_STATUS),
      default: EVENT_STATUS.UPCOMING,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Event = mongoose.model(
  "Event",
  eventSchema,
);

export default Event;