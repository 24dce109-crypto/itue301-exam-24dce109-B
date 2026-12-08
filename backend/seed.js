
require("dotenv").config();

const mongoose = require("mongoose");
const Doctor = require("./models/doctor");

const doctors = [
  {
    name: "Dr. Amit Patel",
    specialization: "Cardiology",
    consultationFee: 500,
    isAvailable: true
  },
  {
    name: "Dr. Neha Shah",
    specialization: "Dermatology",
    consultationFee: 800,
    isAvailable: true
  },
  {
    name: "Dr. Rahul Mehta",
    specialization: "Orthopedics",
    consultationFee: 1000,
    isAvailable: false
  }
];

const seedDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    for (const doctor of doctors) {
      await Doctor.updateOne(
        {
          name: doctor.name,
          specialization: doctor.specialization
        },
        {
          $set: doctor
        },
        {
          upsert: true,
          runValidators: true
        }
      );
    }

    console.log("Three doctors seeded successfully");

    const result = await Doctor.find();

    console.log(result);

  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedDoctors();
