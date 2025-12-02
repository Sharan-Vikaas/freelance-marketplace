import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) throw new Error("❌ Missing MONGODB_URI in environment variables.");

let client;
let clientPromise;

if (!clientPromise) {
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

export default async function connectDB() {
  const connection = await clientPromise;
  return connection.db("freelancer_marketplace");
}
