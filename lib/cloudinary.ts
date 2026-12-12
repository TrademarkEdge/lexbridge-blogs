
// ⚠️ SIRF SERVER PAR USE KAREIN (API routes, server components, server actions).
// Is file ko kisi "use client" component mein import na karein, warna API secret leak ho sakta hai.
// Images dikhane ke liye client par next-cloudinary ka <CldImage /> use karein.

import { v2 as cloudinary, UploadApiResponse } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const DEFAULT_FOLDER = "blog";

/**
 * File (Buffer) Cloudinary par upload karo.
 * Database mein sirf `public_id` save karein, poora URL nahi.
 */
export async function uploadImage(
  file: Buffer,
  options: { folder?: string; publicId?: string } = {}
): Promise<UploadApiResponse> {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: options.folder ?? DEFAULT_FOLDER,
          public_id: options.publicId,
          resource_type: "image",
          allowed_formats: ["jpg", "jpeg", "png", "webp"],
          overwrite: false,
        },
        (error, result) => {
          if (error || !result) return reject(error ?? new Error("Upload failed"));
          resolve(result);
        }
      )
      .end(file);
  });
}

/** Image delete karo (public_id se). */
export async function deleteImage(publicId: string) {
  return cloudinary.uploader.destroy(publicId, { resource_type: "image", invalidate: true });
}

/**
 * Signed upload ke liye signature banao.
 * Admin page (CldUploadWidget) is se bina unsigned preset ke safe upload kar sakta hai.
 */
export function getUploadSignature(params: Record<string, string | number> = {}) {
  const timestamp = Math.round(Date.now() / 1000);
  const paramsToSign = { timestamp, folder: DEFAULT_FOLDER, ...params };

  const signature = cloudinary.utils.api_sign_request(
    paramsToSign,
    process.env.CLOUDINARY_API_SECRET as string
  );

  return {
    signature,
    timestamp,
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
  };
}

export { cloudinary };