import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    await Product.deleteMany();

    await Product.insertMany([
      {
        name: "Money Plant",
        category: "Indoor",
        price: 299,
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b"
      },
      {
        name: "Snake Plant",
        category: "Indoor",
        price: 499,
        image: "https://images.unsplash.com/photo-1616627453079-7d58e0c1b7e5"
      },
      {
        name: "Aloe Vera",
        category: "Indoor",
        price: 399,
        image: "https://images.unsplash.com/photo-1587502536263-9298e1f8c8d3"
      },
      {
        name: "Rose",
        category: "Outdoor",
        price: 599,
        image: "https://images.unsplash.com/photo-1609008808671-0b81b2b081bb"
      },
      {
        name: "Cactus Mix",
        category: "Succulents",
        price: 399,
        image: "https://images.unsplash.com/photo-1616627453079-7d58e0c1b7e5"
      }
    ]);

    console.log("🌱 Products Seeded Successfully");
    process.exit();
  })
  .catch(err => console.log(err));
