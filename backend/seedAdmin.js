import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "./models/User.js";

dotenv.config();

async function seedAdmin() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error(
        "MONGO_URI is missing from environment variables"
      );
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB connected");

    const adminEmail =
      process.env.ADMIN_EMAIL || "admin@ecosense.ai";

    const adminPassword =
      process.env.ADMIN_PASSWORD || "Admin123";

    const hashedPassword = await bcrypt.hash(
      adminPassword,
      10
    );

    const existingAdmin = await User.findOne({
      email: adminEmail.toLowerCase(),
    }).select("+password");

    if (existingAdmin) {
      existingAdmin.fullName = "System Admin";
      existingAdmin.password = hashedPassword;
      existingAdmin.role = "admin";

      await existingAdmin.save();

      console.log("✅ Existing admin updated successfully");
    } else {
      await User.create({
        fullName: "System Admin",
        email: adminEmail.toLowerCase(),
        password: hashedPassword,
        role: "admin",
        points: 0,
        activity: [],
      });

      console.log("✅ Admin created successfully");
    }

    console.log(`Admin email: ${adminEmail}`);
  } catch (error) {
    console.error("❌ Error seeding admin:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed");
  }
}

seedAdmin();