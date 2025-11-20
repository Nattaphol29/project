// /app/api/upload/route.js (สำหรับ App Router)
import { v2 as cloudinary } from 'cloudinary';
import { NextResponse } from 'next/server';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(req) {
  const formData = await req.formData();
  const file = formData.get('file');

  if (!file) {
    return NextResponse.json({ error: 'No file received' }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  try {
    const result = await cloudinary.uploader.upload_stream({ resource_type: 'image' }, (error, result) => {
      if (error) throw error;
    });

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: 'flow-detect' },
        (error, result) => {
          if (error) return reject(NextResponse.json({ error }, { status: 500 }));
          resolve(NextResponse.json({ url: result.secure_url }));
        }
      );
      uploadStream.end(buffer);
    });

  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
