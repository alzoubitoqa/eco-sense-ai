import bcrypt from "bcrypt";
import fs from "fs/promises";
import path from "path";

const usersFilePath = path.join(process.cwd(), "data", "users.json");

async function seedAdmin() {
  try {
    let users = [];

    try {
      const fileData = await fs.readFile(usersFilePath, "utf-8");
      users = JSON.parse(fileData);
    } catch (error) {
      users = [];
    }

    const hashedPassword = await bcrypt.hash("Admin123", 10);

    const adminUser = {
      id: "admin-1",
      fullName: "System Admin",
      email: "admin@ecosense.ai",
      password: hashedPassword,
      role: "admin",
      createdAt: new Date().toISOString(),
    };

    const existingAdminIndex = users.findIndex(
      (user) => user.email === "admin@ecosense.ai"
    );

    if (existingAdminIndex !== -1) {
      users[existingAdminIndex] = adminUser;
    } else {
      users.push(adminUser);
    }

    await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), "utf-8");

    console.log("✅ Admin user seeded successfully");
    console.log("Email: admin@ecosense.ai");
    console.log("Password: Admin123");
  } catch (error) {
    console.error("❌ Error seeding admin:", error);
  }
}

seedAdmin();