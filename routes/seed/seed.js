const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config();

const products = [
  { name: "Bamboo Toothbrush", price: 99, image: "images/bamboo_toothbrush.jpg" },
  { name: "Reusable Water Bottle", price: 499, image: "images/reusable_bottle.jpg" },
  { name: "Organic Cotton Bag", price: 299, image: "images/eco_bag.jpg" },
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("✅ Seeded sample products");
    mongoose.disconnect();
  })
  .catch(err => console.error(err));
