"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

function SuccessPopup({ show, message }) {
  if (!show) return null;
  return (
    <div style={{
      position: "fixed",
      top: 0, left: 0, width: "100vw", height: "100vh",
      background: "rgba(0,0,0,0.12)",
      zIndex: 9999,
      display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      <div style={{
        background: "#fff",
        borderRadius: 18,
        boxShadow: "0 8px 32px rgba(0,123,255,0.18)",
        padding: "2.5rem 2.5rem 2rem 2.5rem",
        display: "flex", flexDirection: "column", alignItems: "center",
        minWidth: 280,
        animation: "pop-bounce 0.5s"
      }}>
        <div style={{ marginBottom: 18 }}>
          <svg width="60" height="60" viewBox="0 0 60 60">
            <circle cx="30" cy="30" r="28" fill="#d1fae5" stroke="#10b981" strokeWidth="3" />
            <polyline points="18,32 27,41 43,22" fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <animate attributeName="points" dur="0.5s" values="18,32 27,41 43,22;18,32 27,41 43,22" repeatCount="1" />
            </polyline>
          </svg>
        </div>
        <div style={{ color: "#10b981", fontWeight: 700, fontSize: 20, textAlign: "center" }}>{message}</div>
      </div>
      <style>{`
        @keyframes pop-bounce {
          0% { transform: scale(0.7); opacity: 0; }
          60% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [profileImg, setProfileImg] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const storedEmail = localStorage.getItem("email") || "";
    const storedName = localStorage.getItem("name") || "";
    const storedPassword = localStorage.getItem("password") || "";
    const storedImg = localStorage.getItem("profileImg") || "";
    setEmail(storedEmail);
    setName(storedName);
    setPassword(storedPassword);
    setProfileImg(storedImg);
    if (!storedEmail) router.push("/login");
  }, [router]);

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem("name", name);
    if (newPassword) {
      localStorage.setItem("password", newPassword);
      setPassword(newPassword);
      setNewPassword("");
      setMessage("บันทึกข้อมูลและเปลี่ยนรหัสผ่านเรียบร้อยแล้ว");
    } else {
      setMessage("บันทึกข้อมูลเรียบร้อยแล้ว");
    }
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 1500);
  };

  const handleImgChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setProfileImg(ev.target.result);
        localStorage.setItem("profileImg", ev.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <SuccessPopup show={showSuccess} message={message} />
      <div style={{
        maxWidth: 420,
        margin: "3rem auto",
        padding: "2.5rem 2rem",
        background: "#fff",
        borderRadius: 18,
        boxShadow: "0 6px 24px rgba(0, 123, 255, 0.13)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}>
        <h2 style={{ textAlign: "center", color: "#0077b6", fontWeight: 800, fontSize: "2rem", marginBottom: 24 }}>
          โปรไฟล์ผู้ใช้
        </h2>
        <form onSubmit={handleSave}>
          <div style={{ marginBottom: 18 }}>
            <label style={{ fontWeight: 600, color: "#023e8a" }}>อีเมล</label>
            <input
              type="email"
              value={email}
              disabled
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #bcdff1", marginTop: 6, background: "#f1faff" }}
            />
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ fontWeight: 600, color: "#023e8a" }}>ชื่อ</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="กรอกชื่อของคุณ"
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #bcdff1", marginTop: 6 }}
            />
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ fontWeight: 600, color: "#023e8a" }}>รหัสผ่านใหม่</label>
            <input
              type="password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              placeholder="กรอกรหัสผ่านใหม่ (ถ้าต้องการเปลี่ยน)"
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #bcdff1", marginTop: 6 }}
            />
          </div>
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 24
          }}>
            {profileImg ? (
              <img src={profileImg} alt="profile" style={{ width: 90, height: 90, borderRadius: "50%", objectFit: "cover", boxShadow: "0 2px 8px rgba(0,123,255,0.13)", border: "3px solid #90e0ef" }} />
            ) : (
              <div style={{ width: 90, height: 90, borderRadius: "50%", background: "linear-gradient(135deg, #90e0ef 60%, #48cae4 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, color: "#0077b6", fontWeight: 700, boxShadow: "0 2px 8px rgba(0,123,255,0.13)", border: "3px solid #90e0ef" }}>
                {name ? name[0].toUpperCase() : email[0]?.toUpperCase()}
              </div>
            )}
            <label style={{ marginTop: 12, color: "#0077b6", fontWeight: 600, cursor: "pointer", fontSize: 15 }}>
              เปลี่ยนรูปโปรไฟล์
              <input type="file" accept="image/*" onChange={handleImgChange} style={{ display: "none" }} />
            </label>
          </div>
          <button
            type="submit"
            style={{
              width: "100%",
              background: "#0077b6",
              color: "#fff",
              padding: "12px 0",
              border: "none",
              borderRadius: 10,
              fontWeight: 700,
              fontSize: "1.1rem",
              marginTop: 10,
              boxShadow: "0 2px 8px rgba(0,123,255,0.10)",
              cursor: "pointer",
            }}
          >
            บันทึกข้อมูล
          </button>
        </form>
        <button
          onClick={() => router.push("/dashboard")}
          style={{
            width: "100%",
            background: "#bcdff1",
            color: "#0077b6",
            padding: "10px 0",
            border: "none",
            borderRadius: 10,
            fontWeight: 600,
            fontSize: "1rem",
            marginTop: 24,
            cursor: "pointer",
          }}
        >
          กลับสู่ Dashboard
        </button>
      </div>
    </>
  );
} 