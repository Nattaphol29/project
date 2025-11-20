import { db } from '../../../lib/db.js'; // ปรับ path ให้ถูกต้อง

export async function POST(request) {
    try {
        const body = await request.json();
        const { pressure, flowRate, time } = body;

        console.log("📡 ได้รับข้อมูลจาก mock-esp.js:");
        console.log("🕒 Time:", time);
        console.log("💧 Pressure:", pressure);
        console.log("🌊 Flow Rate:", flowRate);

        const datetime = new Date(time);
        const sql = 'INSERT INTO SensorData (time, pressure, flowRate) VALUES (?, ?, ?)';
        const values = [datetime, pressure, flowRate];

        await db.execute(sql, values);

        return new Response(JSON.stringify({ message: 'Data saved' }), { status: 200 });
    } catch (error) {
        console.error(error);
        return new Response(JSON.stringify({ error: 'Failed to save data' }), { status: 500 });
    }
}

// export async function GET(request) {
//     try {
//       const { searchParams } = new URL(request.url);
//       const startDate = searchParams.get('startDate');
//       const endDate = searchParams.get('endDate');
//       const limit = parseInt(searchParams.get('limit')) || 100;
  
//       let sql = `SELECT pressure, flowRate, time FROM SensorData `;
//       const params = [];
  
//       if (startDate && endDate) {
//         sql += ` WHERE time BETWEEN ? AND ? `;
//         params.push(startDate + ' 00:00:00', endDate + ' 23:59:59');
//       }
  
//       sql += ` ORDER BY time DESC LIMIT ?`;
//       params.push(limit);
  
//       const [rows] = await db.execute(sql, params);
  
//       rows.reverse(); // เรียงเวลา ASC
  
//       return new Response(JSON.stringify(rows), { status: 200 });
//     } catch (error) {
//       console.error(error);
//       return new Response(JSON.stringify({ error: 'Failed to fetch data' }), { status: 500 });
//     }
//   }
export async function GET() {
  try {
    // ดึงข้อมูลล่าสุด 100 แถว เรียงจากใหม่ → เก่า
    const sql = `SELECT pressure, flowRate, time 
                 FROM SensorData 
                 ORDER BY time DESC 
                 LIMIT 100`;

    const [rows] = await db.execute(sql);

    // เรียงข้อมูลจากเก่า → ใหม่ เพื่อโชว์บน frontend
    rows.reverse();

    return new Response(JSON.stringify(rows), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("❌ GET /api/sensor failed:", error);
    return new Response(JSON.stringify({ error: 'Failed to fetch data' }), { status: 500 });
  }
}
