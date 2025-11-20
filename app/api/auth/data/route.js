import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'your_user',
  password: 'your_password',
  database: 'your_database',
});

export async function POST(req) {
  const { time, pressure, flowRate } = await req.json();

  const sql = 'INSERT INTO sensor_data (time, pressure, flowRate) VALUES (?, ?, ?)';
  await pool.execute(sql, [time, pressure, flowRate]);

  return new Response(JSON.stringify({ message: 'Saved' }), { status: 200 });
}

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const start = searchParams.get('start');
  const end = searchParams.get('end');

  const sql = `
    SELECT * FROM sensor_data
    WHERE time BETWEEN ? AND ?
    ORDER BY time ASC
  `;
  const [rows] = await pool.execute(sql, [start, end]);

  return new Response(JSON.stringify(rows), { status: 200 });
}
