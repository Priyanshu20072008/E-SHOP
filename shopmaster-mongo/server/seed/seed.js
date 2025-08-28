import "dotenv/config";
import mongoose from "mongoose";
import User from "../models/User.js";
import Seller from "../models/Seller.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([User.deleteMany({}), Seller.deleteMany({}), Category.deleteMany({}), Product.deleteMany({})]);

  // Admin
  const admin = await User.create({ name: "Admin", email: "admin@shop.com", password: "Admin@123", role: "admin" });

  // Buyers
  const buyers = await User.insertMany([
    { name:"Asha", email:"asha@demo.com", password:"Buyer@123", role:"buyer" },
    { name:"Ravi", email:"ravi@demo.com", password:"Buyer@123", role:"buyer" },
    { name:"Meera", email:"meera@demo.com", password:"Buyer@123", role:"buyer" },
    { name:"Zoya", email:"zoya@demo.com", password:"Buyer@123", role:"buyer" },
    { name:"Kabir", email:"kabir@demo.com", password:"Buyer@123", role:"buyer" },
  ]);

  // Sellers (pending -> approved)
  const sellerUsers = await User.insertMany([
    { name:"TechKart", email:"seller1@demo.com", password:"Seller@123", role:"seller" },
    { name:"StyleHub", email:"seller2@demo.com", password:"Seller@123", role:"seller" },
    { name:"HomeNest", email:"seller3@demo.com", password:"Seller@123", role:"seller" },
  ]);
  const sellers = await Seller.insertMany([
    { user: sellerUsers[0]._id, shopName:"TechKart", approvalStatus:"approved", approvedBy: admin._id },
    { user: sellerUsers[1]._id, shopName:"StyleHub", approvalStatus:"approved", approvedBy: admin._id },
    { user: sellerUsers[2]._id, shopName:"HomeNest", approvalStatus:"approved", approvedBy: admin._id },
  ]);

  // Categories
  const [electronics, fashion, home] = await Category.insertMany([
    { name:"Electronics", slug:"electronics" },
    { name:"Fashion", slug:"fashion" },
    { name:"Home & Kitchen", slug:"home-kitchen" },
  ]);

  // Products (10)
  const demoImgs = [{ url:"/uploads/demo1.jpg" }, { url:"/uploads/demo2.jpg" }];
  await Product.insertMany([
    { seller: sellers[0]._id, title:"Wireless Mouse", description:"2.4G", images:demoImgs, category: electronics._id, price:599, stock:50, sku:"TK-MSE-001" },
    { seller: sellers[0]._id, title:"Mechanical Keyboard", description:"Blue switch", images:demoImgs, category: electronics._id, price:2999, stock:20, sku:"TK-KBD-002" },
    { seller: sellers[1]._id, title:"Cotton T-Shirt", description:"Medium", images:demoImgs, category: fashion._id, price:399, stock:100, sku:"SH-TS-003" },
    { seller: sellers[1]._id, title:"Denim Jeans", description:"32 size", images:demoImgs, category: fashion._id, price:1499, stock:40, sku:"SH-JE-004" },
    { seller: sellers[1]._id, title:"Sneakers", description:"UK-8", images:demoImgs, category: fashion._id, price:1999, stock:25, sku:"SH-SN-005" },
    { seller: sellers[2]._id, title:"Mixer Grinder", description:"500W", images:demoImgs, category: home._id, price:2199, stock:15, sku:"HN-MX-006" },
    { seller: sellers[2]._id, title:"Air Fryer", description:"3L", images:demoImgs, category: home._id, price:4999, stock:10, sku:"HN-AF-007" },
    { seller: sellers[0]._id, title:"USB-C Cable", description:"1m", images:demoImgs, category: electronics._id, price:199, stock:200, sku:"TK-CBL-008" },
    { seller: sellers[2]._id, title:"Bedsheet Set", description:"Queen", images:demoImgs, category: home._id, price:899, stock:35, sku:"HN-BS-009" },
    { seller: sellers[0]._id, title:"Bluetooth Speaker", description:"10W", images:demoImgs, category: electronics._id, price:1599, stock:30, sku:"TK-SP-010" },
  ]);

  console.log("Seeded: 1 admin, 5 buyers, 3 sellers, 3 categories, 10 products");
  await mongoose.disconnect();
};
run().catch(e=>{ console.error(e); process.exit(1); });
