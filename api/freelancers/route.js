import { NextResponse } from "next/server";
import connectDB from "../../lib/mongo";

export async function POST(req) {
  try {
    const data = await req.json();
    const db = await connectDB();

    const result = await db.collection("freelancers").insertOne({
      ...data,
      created_at: new Date(),
      availability: data.availability ?? true,
    });

    return NextResponse.json({ success: true, id: result.insertedId });
  } catch (err) {
    console.error("Freelancer POST error:", err);
    return NextResponse.json({ error: "Failed to save freelancer" }, { status: 500 });
  }
}
