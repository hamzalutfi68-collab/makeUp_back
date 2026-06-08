const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, ".env") });

const Category = require("./models/category");
const Product = require("./models/product");

const checkDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    const categories = await Category.find({});
    console.log("\n--- CATEGORIES ---");
    console.log(categories.map(c => ({ _id: c._id, name: c.name, slug: c.slug })));

    const products = await Product.find({});
    console.log("\n--- PRODUCTS (first 5) ---");
    console.log(products.slice(0, 5).map(p => ({ _id: p._id, name: p.name, price: p.price, category: p.category })));

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

checkDB();
