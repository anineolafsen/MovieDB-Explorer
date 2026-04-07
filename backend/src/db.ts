import mongoose from "mongoose";

export async function connectToDb(uri: string) {
  // Prevents unindexed field queries from being allowed implicitly
  mongoose.set("strictQuery", true);
  // Open a single shared connection for the app; fail fast on slow DNS/handshake
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  console.log("MongoDB connected: ✅");
}
