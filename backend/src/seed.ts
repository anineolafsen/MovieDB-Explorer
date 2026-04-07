import "dotenv/config";
import { connectToDb } from "./db.js";
import Movie from "./models/Movie.js";
import mongoose from "mongoose";
import path from "node:path";
import fs from "node:fs/promises";

async function seed() {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/movies";
  await connectToDb(uri);
  const file = path.join(process.cwd(), "seed", "movies.json");
  const raw = await fs.readFile(file, "utf-8");
  const jsonItems = JSON.parse(raw);

  // Drop existing movies to avoid duplicates on reruns
  await Movie.deleteMany({});
  console.log("1) 🗑️ Cleared database of existing movies");

  // Bulk insert movies from the seed file
  // (model-level defaults handle rating fields)
  await Movie.insertMany(jsonItems.map((item: any) => ({
    title: item.title,
    year: item.year,
    imgCover: item.imgCover,
    genres: item.genres || [],
    description: item.description || "",
  })));
  console.log(`2) ✔ Inserted ${jsonItems.length} movies into the database successfully`);
  
  // Close the connection after seeding to exit cleanly
  await mongoose.connection.close();
  console.log("3) 🔒 Closed the MongoDB connection");

  process.exit(0);
}
seed().catch((err) => {
  console.error("❌  Seeding failed:", err);
  process.exit(1);
});
