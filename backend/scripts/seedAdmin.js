/**
 * One-time script to create the first admin user.
 * Usage: node scripts/seedAdmin.js
 */
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");

const ADMIN = {
  fullname: "Gourav Kumar Pandit",
  username: "gourav",
  password: "123456",
  role: "admin",
};

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);

  const exists = await User.findOne({ username: ADMIN.username });
  if (exists) {
    console.log(`User "${ADMIN.username}" already exists. Skipping.`);
    process.exit(0);
  }

  await User.create(ADMIN);
  console.log("Admin user created successfully!");
  console.log(`  Username: ${ADMIN.username}`);
  console.log(`  Password: ${ADMIN.password}`);
  console.log(`  Role: ${ADMIN.role}`);
  console.log("\nLog in at http://localhost:5173/admin/login");

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
