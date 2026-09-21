import mongoose from "mongoose";

import env from "../../config/env.js";

import Academic from "../../modules/academics/models/academic.model.js";

const academicData = [
  {
    university: "Veer Narmad South Gujarat University",
    college: "TEST COLLEGE",
    department: "Information Technology",
    degree: "B.Sc IT",
    semesters: 6,
    isActive: true,
  },
];

const seedAcademics = async () => {
  try {
    await mongoose.connect(env.MONGODB_URI);

    console.log("MongoDB connected");

    await Academic.deleteMany({});

    await Academic.insertMany(academicData);

    console.log("Academic data seeded successfully");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Academic seeding failed");
    console.error(error.message);

    await mongoose.disconnect();
    process.exit(1);
  }
};

seedAcademics();