"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profile_picture, setProfile_picture] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  // อัปโหลดรูปไป Cloudinary แล้วรับ URL กลับมา
  const uploadImage = async () => {
    if (!imageFile) return "";

    setIsUploading(true);

    const formData = new FormData();
    formData.append("file", imageFile);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Upload failed");
      setProfile_picture(data.url);
      setIsUploading(false);
      return data.url;
    } catch (err) {
      setError(err.message);
      setIsUploading(false);
      return "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // อัปโหลดรูปก่อนส่งข้อมูลสมัคร
    const imageUrl = await uploadImage();

    if (imageFile && !imageUrl) {
      // หากมีไฟล์แต่ไม่สามารถอัปโหลดได้
      setError("ไม่สามารถอัปโหลดรูปภาพได้");
      return;
    }

    // ส่งข้อมูลสมัครพร้อม URL รูปภาพ (ถ้ามี)
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        password,
        profile_picture: imageUrl || "", // ส่ง "" หากไม่มีรูป
      }),
    });

    if (res.ok) {
      alert("สมัครสมาชิกสำเร็จ! กรุณาเข้าสู่ระบบ");
      router.push("/login");
    } else {
      const data = await res.json();
      setError(data.message || "เกิดข้อผิดพลาด");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-blue-400">
      <form
        onSubmit={handleSubmit}
        className="bg-white/90 backdrop-blur-md border border-blue-200 shadow-2xl rounded-3xl p-10 w-full max-w-md animate-fade-in"
      >
        <div className="flex items-center justify-center mb-6">
          <span className="text-sky-600 text-4xl mr-2">💧</span>
          <h2 className="text-3xl font-extrabold text-sky-700">Flow-Detect</h2>
        </div>
        <p className="text-center text-gray-600 mb-6 text-sm">
          สมัครใช้งานระบบตรวจจับน้ำรั่วอัจฉริยะ
        </p>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm border border-red-300">
            {error}
          </div>
        )}

        <label className="block text-sky-800 text-sm font-medium mb-1">รูปโปรไฟล์ (ไม่บังคับ)</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
          className="mb-6"
        />

        <label className="block text-sky-800 text-sm font-medium mb-1">ชื่อ</label>
        <input
          type="text"
          placeholder=" "
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 bg-white"
        />

        <label className="block text-sky-800 text-sm font-medium mb-1">อีเมล</label>
        <input
          type="email"
          placeholder="example@email.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 bg-white"
        />

        <label className="block text-sky-800 text-sm font-medium mb-1">รหัสผ่าน</label>
        <input
          type="password"
          placeholder="••••••••"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-6 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 bg-white"
        />

        <button
          type="submit"
          disabled={isUploading}
          className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-xl font-semibold transition duration-200 shadow-md disabled:opacity-50"
        >
          {isUploading ? "กำลังอัปโหลดรูป..." : "สมัครสมาชิก"}
        </button>

        <p className="text-center text-sm text-gray-500 mt-6">
          มีบัญชีอยู่แล้ว?{" "}
          <a href="/login" className="text-sky-600 font-medium hover:underline">
            เข้าสู่ระบบ
          </a>
        </p>
      </form>
    </div>
  );
}
