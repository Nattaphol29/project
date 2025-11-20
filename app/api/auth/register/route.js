import { db } from "../../../../lib/db";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { name, email, password, profile_picture } = await req.json();

  if (!name || !email || !password) {
    return NextResponse.json({ message: "Missing fields" }, { status: 400 });
  }

  const [existing] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  if (Array.isArray(existing) && existing.length > 0) {
    return NextResponse.json({ message: "User already exists" }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await db.query(
    "INSERT INTO users (name, email, password, profile_picture) VALUES (?, ?, ?, ?)",
    [name, email, hashedPassword, profile_picture || null]
  );

  return NextResponse.json({ message: "User registered successfully" });
}
