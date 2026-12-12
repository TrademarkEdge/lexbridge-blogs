import crypto from "crypto";

// Admin password check (constant-time). Password header "x-admin-password" mein aata hai.
export function isAdminRequest(req: Request) {
  const given = req.headers.get("x-admin-password") ?? "";
  const expected = process.env.ADMIN_PASSWORD ?? "";
  if (!given || !expected) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}