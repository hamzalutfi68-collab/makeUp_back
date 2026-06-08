const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

// Load env vars
dotenv.config({ path: path.join(__dirname, ".env") });

const User = require("./models/user");

const seedAdmin = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    const adminEmail = "admin@sadiq.com";
    let admin = await User.findOne({ email: adminEmail });

    if (!admin) {
      admin = await User.create({
        fullName: "Admin Sadiq",
        email: adminEmail,
        password: "adminpassword",
        phoneNumber: "1234567890",
        role: "admin",
        isEmailVerified: true,
        isActive: true,
      });
      console.log(`Admin user created successfully!`);
      console.log(`Email: ${adminEmail}`);
      console.log(`Password: adminpassword`);
    } else {
      admin.role = "admin";
      admin.isEmailVerified = true;
      admin.isActive = true;
      await admin.save();
      console.log(`Admin user already exists. Verified admin privileges and active status.`);
    }

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding admin: ${error.message}`);
    process.exit(1);
  }
};

seedAdmin();
