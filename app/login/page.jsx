"use client";

// import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import liff from "@line/liff";
import { signIn, signOut, useSession } from "next-auth/react";


export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [email, setEmail] = useState("jo@gmail.com");
  const [password, setPassword] = useState("1234");
  const [error, setError] = useState("");
  const [liffReady, setLiffReady] = useState(false);
  
  useEffect(() => {
    // ป้องกัน redirect ถ้ายัง logout ไม่เสร็จจริง
    if (status === "authenticated") {
      router.push("/dashboard");
    }
  }, [status, session, router]);

  // useEffect(() => {
  //   // เริ่มต้น LIFF
  //   const initLiff = async () => {
  //     try {
  //       await liff.init({ liffId: process.env.NEXT_PUBLIC_LIFF_ID });
  //       setLiffReady(true);
  //     } catch (err) {
  //       console.error("LIFF init failed", err);
  //       setError("ไม่สามารถโหลด LINE Login ได้");
  //     }
  //   };

  //   initLiff();
  // }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const result = await signIn("credentials", {
      redirect: false,  // ✅ ป้องกัน redirect อัตโนมัติ
      email,
      password,
    });

    if (result.ok) {
      // localStorage.setItem("email", email);
      router.push("/dashboard");
    } else {
      setError("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    }
  };

  const handleLineLogin = async () => {
    if (!liff.isLoggedIn()) {
      liff.login();
    } else {
      const profile = await liff.getProfile();
      const idToken = liff.getIDToken();

      const res = await fetch("/api/login-line", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken, profile }),
      });

      if (res.ok) {
        const data = await res.json();
        // บันทึกข้อมูล user ลง localStorage
        localStorage.setItem("email", data.profile.email || data.profile.sub || "lineuser");
        localStorage.setItem("name", data.profile.name || data.profile.displayName || "");
        router.push("/dashboard");
      } else {
        setError("เข้าสู่ระบบด้วย LINE ล้มเหลว");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 via-blue-200 to-sky-400">
      <form
        onSubmit={handleSubmit}
        className="bg-white/90 shadow-2xl backdrop-blur-sm rounded-3xl p-10 w-full max-w-md border border-blue-100"
      >
        <div className="flex items-center justify-center mb-6">
          <span className="text-sky-600 text-4xl mr-2 drop-shadow">💧</span>
          <h2 className="text-3xl font-extrabold text-sky-700 tracking-tight drop-shadow-sm">
            Flow-Detect
          </h2>
        </div>

        <p className="text-center text-gray-600 mb-6 text-sm">
          ระบบตรวจจับและแจ้งเตือนน้ำรั่วอัจฉริยะ
        </p>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm border border-red-300">
            {error}
          </div>
        )}

        <label className="block mb-1 text-sm font-medium text-sky-800">
          อีเมล
        </label>
        <input
          type="email"
          placeholder="example@email.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 bg-white"
        />

        <label className="block mb-1 text-sm font-medium text-sky-800">
          รหัสผ่าน
        </label>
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
          className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-xl font-semibold transition duration-200 shadow-md"
        >
          เข้าสู่ระบบ
        </button>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-gray-500">หรือ</span>
          </div>
        </div>

        {/* ปุ่ม LINE Login */}
        <button
          type="button"
          onClick={() => signIn("line", { callbackUrl: "/dashboard" })}
          className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold transition duration-200 shadow-md flex items-center justify-center gap-2"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/41/LINE_logo.svg"
            alt="Line logo"
            className="w-5 h-5"
          />
          เข้าสู่ระบบด้วย LINE
        </button>

        {/* ลิงก์สมัครสมาชิก */}
        <p className="text-center text-sm text-gray-500 mt-4">
          ยังไม่มีบัญชี?{" "}
          <a href="/register" className="text-sky-600 hover:underline font-medium">
            สมัครสมาชิก
          </a>
        </p>

        <p className="text-center text-sm text-gray-500 mt-6">
          © {new Date().getFullYear()} Flow-Detect | ระบบตรวจจับน้ำรั่ว
        </p>
      </form>
    </div>
  );
}
