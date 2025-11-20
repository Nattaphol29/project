"use client";

import React, { useState, useEffect } from "react";
import { DateRangePicker } from "../components/DateRangePicker";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function getDateNDaysAgo(n) {
  const date = new Date();
  date.setDate(date.getDate() - n);
  return date.toISOString().split("T")[0];
}

// function ProfileBar() {
//   const { data: session } = useSession();
//   const router = useRouter();
//   // const [email, setEmail] = useState("");
//   // const [name, setName] = useState("");
//   // const [profileImg, setProfileImg] = useState("");
//   useEffect(() => {
//     setEmail(localStorage.getItem("email") || "");
//     setName(localStorage.getItem("name") || "");
//     setProfileImg(localStorage.getItem("profileImg") || "");
//   }, []);

//   if (!session || !session.user) {
//     return null; // หรือแสดง loading / redirect
//   }
//   const { name, email, image: profileImg } = session.user;

//   const handleLogout = () => {
//     // localStorage.removeItem("email");
//     router.push("/login");
//   };
//   if (!email) return null;
//   return (
//     <div
//       style={{
//         width: "100%",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "flex-end",
//         gap: 20,
//         background: "linear-gradient(90deg, #e0f7fa 0%, #caf0f8 100%)",
//         borderRadius: 18,
//         boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
//         padding: "14px 40px 14px 24px",
//         marginBottom: 32,
//         position: "relative",
//         zIndex: 10,
//       }}
//     >
//       <div style={{
//         display: "flex",
//         alignItems: "center",
//         gap: 12,
//         background: "#fff",
//         borderRadius: "50px",
//         padding: "6px 18px 6px 10px",
//         boxShadow: "0 1px 6px rgba(0,123,255,0.08)",
//       }}>
//         {profileImg ? (
//           <img src={profileImg} alt="profile" style={{ width: 38, height: 38, borderRadius: "50%", objectFit: "cover", boxShadow: "0 1px 4px rgba(0,123,255,0.10)" }} />
//         ) : (
//           <div style={{
//             width: 38,
//             height: 38,
//             borderRadius: "50%",
//             background: "linear-gradient(135deg, #90e0ef 60%, #48cae4 100%)",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             fontSize: 22,
//             color: "#0077b6",
//             fontWeight: 700,
//             boxShadow: "0 1px 4px rgba(0,123,255,0.10)",
//           }}>
//             {name ? name[0].toUpperCase() : email[0].toUpperCase()}
//           </div>
//         )}
//         <span style={{ fontWeight: 600, color: "#0077b6", fontSize: "1.08rem", letterSpacing: 0.2 }}>
//           {name ? name : email}
//         </span>
//       </div>
//       <button
//         onClick={() => router.push("/profile")}
//         style={{
//           background: "#48cae4",
//           color: "#fff",
//           border: "none",
//           borderRadius: 16,
//           padding: "7px 20px",
//           fontWeight: 600,
//           cursor: "pointer",
//           fontSize: "1rem",
//           boxShadow: "0 1px 4px rgba(72,202,228,0.12)",
//           transition: "background 0.2s, transform 0.2s",
//         }}
//         onMouseOver={e => e.currentTarget.style.background = '#0096c7'}
//         onMouseOut={e => e.currentTarget.style.background = '#48cae4'}
//       >
//         โปรไฟล์
//       </button>
//       <button
//         onClick={handleLogout}
//         style={{
//           background: "#e63946",
//           color: "#fff",
//           border: "none",
//           borderRadius: 16,
//           padding: "7px 20px",
//           fontWeight: 600,
//           cursor: "pointer",
//           fontSize: "1rem",
//           boxShadow: "0 1px 4px rgba(230,57,70,0.12)",
//           transition: "background 0.2s, transform 0.2s",
//         }}
//         onMouseOver={e => e.currentTarget.style.background = '#b5171e'}
//         onMouseOut={e => e.currentTarget.style.background = '#e63946'}
//       >
//         Logout
//       </button>
//     </div>
//   );
// }

function ProfileBar() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    if (status === "loading") return;
  
    if (!session || !session.user) {
      // ไม่ต้อง redirect ซ้ำ ถ้าเรากำลัง logout อยู่
      if (!isLoggingOut) {
        router.push("/login");
      }
    }
  }, [status, session, router, isLoggingOut]);
  

  if (status === "loading" || isLoggingOut) {
    return <div>Loading...</div>;
  }
  if (!session || !session.user) return null;

  const handleLogout = async () => {
    // setIsLoggingOut(true); // แสดง Loading
    await signOut({ callbackUrl: "/login" }); // ให้ next-auth พา redirect เอง
  };
  

  const { name, email, image: profileImg } = session.user;

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 20,
        background: "linear-gradient(90deg, #e0f7fa 0%, #caf0f8 100%)",
        borderRadius: 18,
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        padding: "14px 40px 14px 24px",
        marginBottom: 32,
        position: "relative",
        zIndex: 10,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: "#fff",
          borderRadius: "50px",
          padding: "6px 18px 6px 10px",
          boxShadow: "0 1px 6px rgba(0,123,255,0.08)",
        }}
      >

        {profileImg ? (
          <img
            src={profileImg}
            alt="profile"
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              objectFit: "cover",
              boxShadow: "0 1px 4px rgba(0,123,255,0.10)",
            }}
          />
        ) : (
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #90e0ef 60%, #48cae4 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              color: "#0077b6",
              fontWeight: 700,
              boxShadow: "0 1px 4px rgba(0,123,255,0.10)",
            }}
          >
            {name ? name[0].toUpperCase() : email[0].toUpperCase()}
          </div>
        )}
        <span
          style={{
            fontWeight: 600,
            color: "#0077b6",
            fontSize: "1.08rem",
            letterSpacing: 0.2,
          }}
        >
          {name || email}
        </span>
      </div>
      <button
        onClick={() => router.push("/profile")}
        style={{
          background: "#48cae4",
          color: "#fff",
          border: "none",
          borderRadius: 16,
          padding: "7px 20px",
          fontWeight: 600,
          cursor: "pointer",
          fontSize: "1rem",
          boxShadow: "0 1px 4px rgba(72,202,228,0.12)",
          transition: "background 0.2s, transform 0.2s",
        }}
        onMouseOver={(e) => (e.currentTarget.style.background = "#0096c7")}
        onMouseOut={(e) => (e.currentTarget.style.background = "#48cae4")}
      >
        โปรไฟล์
      </button>
      <button
        onClick={handleLogout}
        style={{
          background: "#e63946",
          color: "#fff",
          border: "none",
          borderRadius: 16,
          padding: "7px 20px",
          fontWeight: 600,
          cursor: "pointer",
          fontSize: "1rem",
          boxShadow: "0 1px 4px rgba(230,57,70,0.12)",
          transition: "background 0.2s, transform 0.2s",
        }}
        onMouseOver={(e) => (e.currentTarget.style.background = "#b5171e")}
        onMouseOut={(e) => (e.currentTarget.style.background = "#e63946")}
      >
        Logout
      </button>
    </div>
  );
}
export default function DashboardPage() {
  const [dateRange, setDateRange] = useState({ startDate: "", endDate: "" });
  const [data, setData] = useState([]);
  const [showHistoryControls, setShowHistoryControls] = useState(false);
  const [isRealtime, setIsRealtime] = useState(true);
  const router = useRouter();
  const [startDate, setStartDate] = useState("2025-07-01"); // กำหนดค่าเริ่มต้นเองได้
  const [endDate, setEndDate] = useState("2025-07-22");
  const [loading, setLoading] = useState(false);

  const handleQuickRange = (range) => {
    const today = new Date().toISOString().split("T")[0];
    let startDate = "";

    switch (range) {
      case "1d":
        startDate = getDateNDaysAgo(1);
        break;
      case "1w":
        startDate = getDateNDaysAgo(7);
        break;
      case "1m":
        startDate = getDateNDaysAgo(30);
        break;
      case "1y":
        startDate = getDateNDaysAgo(365);
        break;
      default:
        startDate = "";
    }

    setDateRange({ startDate, endDate: today });
  };

  useEffect(() => {
    if (isRealtime) {
      const today = new Date().toISOString().split("T")[0];
      setDateRange({ startDate: today, endDate: today });
    }
  }, [isRealtime]);

  useEffect(() => {
    const interval = setInterval(() => {
      fetchSensorData();
    }, 5000); // 5000 ms = 5 วินาที

    // เรียกทันทีตอน mount ครั้งแรก
    fetchSensorData();

    return () => clearInterval(interval); // เคลียร์ interval เมื่อ component unmount
  }, [startDate, endDate]);

  const fetchSensorData = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/sensor?startDate=${startDate}&endDate=${endDate}&limit=100`
      );
      if (!res.ok) {
        throw new Error("Failed to fetch data");
      }
      const json = await res.json();
      const formattedData = json.map((item) => ({
        ...item,
        time: new Date(item.time).toLocaleTimeString(), // หรือ .toLocaleString()
        pressure: Number(item.pressure),
        flowRate: Number(item.flowRate),
      }));
      console.log(formattedData);
      setData(formattedData);
    } catch (error) {
      console.error(error);
      setData([]);
    }
    setLoading(false);
  };

  // useEffect(() => {
  //   const fetchData = async () => {
  //     if (!dateRange.startDate || !dateRange.endDate) return;

  //     const res = await fetch(
  //       `/api/flow-pressure?startDate=${dateRange.startDate}&endDate=${dateRange.endDate}`//apiมาโชข้อมูล
  //     );
  //     const json = await res.json();
  //     setData(json);
  //   };

  //   fetchData();
  // }, [dateRange]);

  // useEffect(() => {
  //   // ถ้าไม่มี email ใน localStorage ให้ redirect ไป login
  //   if (!localStorage.getItem("email")) {
  //     router.push("/login");
  //   }
  // }, []);

  const flowRates = data.map((d) => d.flowRate);
  const pressures = data.map((d) => d.pressure);

  const latestFlowRate = flowRates.length > 0 ? flowRates[flowRates.length - 1].toFixed(2) : "0.00";
  const latestPressure = pressures.length > 0 ? pressures[pressures.length - 1].toFixed(2) : "0.00";

  const avgFlowRate =
    flowRates.length > 0
      ? (flowRates.reduce((a, b) => a + b, 0) / flowRates.length).toFixed(2)
      : "0.00";

  const avgPressure =
    pressures.length > 0
      ? (pressures.reduce((a, b) => a + b, 0) / pressures.length).toFixed(2)
      : "0.00";


  // if (session) {
  //   return (
  //     <div>
  //       <p>สวัสดี, {session.user?.name}!</p>
  //       <button
  //         className="bg-red-500 text-white px-4 py-2 rounded"
  //         onClick={() => signOut()}
  //       >
  //         ออกจากระบบ
  //       </button>
  //     </div>
  //   );
  // }
  return (
    <div
      style={{
        maxWidth: 1200,
        margin: "2rem auto",
        padding: "2rem",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#0c234b",
        backgroundColor: "#f9fcff",
        borderRadius: 16,
        boxShadow: "0 8px 24px rgba(12, 35, 75, 0.15)",
        position: "relative",
      }}
    >
      <ProfileBar />
      <h1
        style={{
          textAlign: "center",
          marginBottom: "2.5rem",
          fontSize: "3rem",
          fontWeight: "900",
          background: "linear-gradient(90deg, #0077b6, #00b4d8, #90e0ef)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textShadow: "0 2px 10px rgba(0, 123, 255, 0.5)",
          letterSpacing: "2px",
          userSelect: "none",
          cursor: "default",
        }}
      >
        ระบบตรวจจับน้ำรั่ว
        <br />
        <span
          style={{
            fontSize: "1.5rem",
            fontWeight: "600",
            color: "#0077b6",
            textShadow: "1px 1px 4px rgba(0, 116, 217, 0.5)",
            letterSpacing: "1px",
            fontStyle: "italic",
          }}
        >
          (Water Leakage Detection)
        </span>
      </h1>

      {/* Toggle buttons */}
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        {!showHistoryControls ? (
          <button
            onClick={() => {
              setShowHistoryControls(true);
              setIsRealtime(false);
              const today = new Date().toISOString().split("T")[0];
              setDateRange({ startDate: getDateNDaysAgo(7), endDate: today });
            }}
            style={{ ...buttonStyle, backgroundColor: "#0077b6" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#005f8a")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#0077b6")
            }
          >
            ดูข้อมูลย้อนหลัง
          </button>
        ) : (
          <button
            onClick={() => {
              setShowHistoryControls(false);
              setIsRealtime(true);
              setDateRange({ startDate: "", endDate: "" });
            }}
            style={{ ...buttonStyle, backgroundColor: "#00b4d8" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#0097bb")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#00b4d8")
            }
          >
            ดูแบบเรียลไทม์
          </button>
        )}
      </div>

      {/* History Controls */}
      {showHistoryControls && (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "1rem",
              marginBottom: "1.5rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { label: "1 วัน", value: "1d" },
              { label: "1 สัปดาห์", value: "1w" },
              { label: "1 เดือน", value: "1m" },
              { label: "1 ปี", value: "1y" },
            ].map((btn) => (
              <button
                key={btn.value}
                onClick={() => handleQuickRange(btn.value)}
                style={historyButtonStyle}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#0077b6")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#00b4d8")
                }
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div
            style={{
              maxWidth: 420,
              margin: "0 auto 3rem",
              padding: "1rem 1.5rem",
              borderRadius: 10,
              boxShadow:
                "0 6px 16px rgba(0, 180, 216, 0.3), inset 0 0 10px rgba(0,123,255,0.12)",
              backgroundColor: "#caf0f8",
              transition: "all 0.3s ease",
            }}
          >
            <DateRangePicker onChange={setDateRange} />
          </div>
        </>
      )}

      {/* Summary Cards */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "2.5rem",
          marginBottom: "3.5rem",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            flex: "1 1 280px",
            backgroundColor: "#ade8f4",
            borderRadius: 16,
            boxShadow: "0 6px 18px rgba(0, 123, 255, 0.15)",
            padding: "2rem 1.5rem",
            textAlign: "center",
            transition: "transform 0.3s ease",
          }}
          className="summary-card"
        >
          <h3
            style={{
              color: "#023e8a",
              marginBottom: "0.7rem",
              fontWeight: "700",
              fontSize: "1.3rem",
            }}
          >
            อัตราการไหลน้ำล่าสุด
          </h3>
          <p
            style={{
              fontSize: "3rem",
              fontWeight: "900",
              margin: 0,
              color: "#0077b6",
            }}
          >
            {latestFlowRate} ลิตร/นาที
          </p>
          <small style={{ color: "#023e8a", fontWeight: "600" }}>
            ค่าเฉลี่ย: {avgFlowRate} ลิตร/นาที
          </small>
        </div>

        <div
          style={{
            flex: "1 1 280px",
            backgroundColor: "#b7e4c7",
            borderRadius: 16,
            boxShadow: "0 6px 18px rgba(33, 150, 83, 0.15)",
            padding: "2rem 1.5rem",
            textAlign: "center",
            transition: "transform 0.3s ease",
          }}
          className="summary-card"
        >
          <h3
            style={{
              color: "#2d6a4f",
              marginBottom: "0.7rem",
              fontWeight: "700",
              fontSize: "1.3rem",
            }}
          >
            แรงดันน้ำล่าสุด
          </h3>
          <p
            style={{
              fontSize: "3rem",
              fontWeight: "900",
              margin: 0,
              color: "#40916c",
            }}
          >
            {latestPressure} PSI
          </p>
          <small style={{ color: "#2d6a4f", fontWeight: "600" }}>
            ค่าเฉลี่ย: {avgPressure} PSI
          </small>
        </div>
      </div>


      {/* Charts */}
      <section
        style={{
          backgroundColor: "#e0fbfc",
          padding: "1.5rem 2rem 2rem",
          borderRadius: 16,
          boxShadow: "0 6px 16px rgba(0, 0, 0, 0.1)",
          marginBottom: "3rem",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <h2
          style={{
            color: "#023e8a",
            marginBottom: "1.2rem",
            textAlign: "center",
            fontWeight: "700",
            fontSize: "1.8rem",
          }}
        >
          อัตราการไหลน้ำ (Flow Rate)
        </h2>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#90e0ef" />
            <XAxis dataKey="time" stroke="#0077b6" tick={{ fontSize: 12 }} />
            {/* <YAxis stroke="#0077b6" tick={{ fontSize: 12 }} /> */}
            <YAxis
              stroke="#40916c"
              tick={{ fontSize: 12 }}
              domain={['dataMin - 5', 'dataMax + 5']}
              tickFormatter={(value) => `${(value).toFixed(1)} L/M`}  // หารล้าน
            />

            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="flowRate"
              stroke="#0077b6"
              strokeWidth={3}
              activeDot={{ r: 8 }}
              name="อัตราการไหล (ลิตร/นาที)"
            />
          </LineChart>
        </ResponsiveContainer>
      </section>

      <section
        style={{
          backgroundColor: "#e6f4ea",
          padding: "1.5rem 2rem 2rem",
          borderRadius: 16,
          boxShadow: "0 6px 16px rgba(0, 0, 0, 0.1)",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <h2
          style={{
            color: "#2d6a4f",
            marginBottom: "1.2rem",
            textAlign: "center",
            fontWeight: "700",
            fontSize: "1.8rem",
          }}
        >
          แรงดันน้ำ (Pressure)
        </h2>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#b7e4c7" />
            <XAxis dataKey="time" stroke="#40916c" tick={{ fontSize: 12 }} />
            {/* <YAxis stroke="#40916c" tick={{ fontSize: 12 }} /> */}
            {/* <YAxis
              stroke="#40916c"
              tick={{ fontSize: 12 }}
              domain={['dataMin - 5', 'dataMax + 5']} // กำหนดให้เริ่มที่ 0 และสูงสุด = ค่าสูงสุด + 5
            /> */}
            <YAxis
              stroke="#40916c"
              tick={{ fontSize: 12 }}
              domain={['dataMin - 5', 'dataMax + 5']}
              tickFormatter={(value) => `${(value).toFixed(1)} PSI`}  // หารล้าน
            />


            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="pressure"
              stroke="#40916c"
              strokeWidth={3}
              activeDot={{ r: 8 }}
              name="แรงดัน (PSI)"
            />
          </LineChart>
        </ResponsiveContainer>
      </section>
    </div>
  );
}

const buttonStyle = {
  padding: "0.65rem 1.5rem",
  borderRadius: 8,
  border: "none",
  backgroundColor: "#00b4d8",
  color: "white",
  cursor: "pointer",
  fontWeight: "700",
  fontSize: "1rem",
  boxShadow: "0 4px 10px rgba(0, 180, 216, 0.7)",
  transition: "background-color 0.3s ease, transform 0.2s ease",
  userSelect: "none",
};

const historyButtonStyle = {
  ...buttonStyle,
  padding: "0.55rem 1.2rem",
  fontWeight: "600",
  fontSize: "0.9rem",
  backgroundColor: "#00b4d8",
};

