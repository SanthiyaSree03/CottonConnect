require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const connectDB = require("../config/db");
const Admin = require("../models/Admin");

const createAdmin = async () => {
  try {
    await connectDB();

    const existingAdmin = await Admin.findOne({
      email: process.env.ADMIN_EMAIL,
    });

    if (existingAdmin) {
      console.log("Admin account already exists!");
      return;
    }

    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

    const admin = new Admin({
      username: process.env.ADMIN_USERNAME,
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword,
    });

    await admin.save();

    console.log("Admin account created successfully!");
    console.log("Username:", admin.username);
    console.log("Email:", admin.email);
    console.log("Password stored securely as a hash.");
  } catch (error) {
    console.log("Error creating admin:", error.message);
  } finally {
    await mongoose.connection.close();
  }
};

createAdmin();
