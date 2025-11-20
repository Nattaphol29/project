"use client";

import React, { useState, useEffect } from "react";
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

function Dashboard() {
  const [data, setData] = useState([]);
  const [startDate, setStartDate] = useState("2025-07-01"); // กำหนดค่าเริ่มต้นเองได้
  const [endDate, setEndDate] = useState("2025-07-22");
  const [loading, setLoading] = useState(false);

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
      setData(formattedData);
    } catch (error) {
      console.error(error);
      setData([]);
    }
    setLoading(false);
  };


  return (
    <div style={{ maxWidth: 900, margin: "auto", padding: 20 }}>
      <h2>Dashboard Sensor Data</h2>

      <div style={{ marginBottom: 20 }}>
        <label>
          Start Date:{" "}
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </label>
        <label style={{ marginLeft: 20 }}>
          End Date:{" "}
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </label>
      </div>

      {loading ? (
        <p>Loading data...</p>
      ) : (
        <>
          {data.length === 0 ? (
            <p>No data available for selected dates.</p>
          ) : (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                {/* <XAxis dataKey="time" tick={{ fontSize: 12 }} /> */}
                <XAxis
                  dataKey="time"
                  tick={{ fontSize: 12 }}
                  minTickGap={20}
                  tickFormatter={(tick) => tick.slice(0, 5)} // เอาแค่ HH:mm
                />
                <YAxis  />
                {/* <YAxis domain={[0, 110]} /> */}
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="pressure"
                  stroke="#8884d8"
                  name="Pressure (PSI)"
                />
                <Line
                  type="monotone"
                  dataKey="flowRate"
                  stroke="#82ca9d"
                  name="Flow Rate (L/min)"
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </>
      )}
    </div>
  );
}

export default Dashboard;
