export async function POST(req) {
  const { idToken, profile } = await req.json();

  // ตรวจสอบ idToken กับ LINE (ใช้ Channel ID)
  const verifyRes = await fetch("https://api.line.me/oauth2/v2.1/verify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      id_token: idToken,
      client_id: "2007783778", // Channel ID
    }),
  });

  const verifyData = await verifyRes.json();

  if (verifyData && verifyData.sub) {
    // idToken ถูกต้อง, สามารถสร้าง session หรือ JWT ได้
    // ตัวอย่าง: return profile หรือข้อมูล user กลับไป
    return new Response(JSON.stringify({ success: true, profile: verifyData }), { status: 200 });
  } else {
    return new Response(JSON.stringify({ error: "Invalid LINE token" }), { status: 401 });
  }
} 