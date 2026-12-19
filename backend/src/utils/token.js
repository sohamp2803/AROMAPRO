import crypto from "node:crypto";
import jwt from "jsonwebtoken";

function durationToMs(value, fallbackMs) {
  if (!value) return fallbackMs;
  const match = /^(\d+)([smhd])$/.exec(String(value).trim());
  if (!match) return fallbackMs;
  const amount = Number(match[1]);
  const unit = { s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 }[match[2]];
  return amount * unit;
}

export const ACCESS_TOKEN_SECRET =
  process.env.ACCESS_TOKEN_SECRET ||
  process.env.JWT_SECRET ||
  "aromapro-access-dev-secret";
export const REFRESH_TOKEN_SECRET =
  process.env.REFRESH_TOKEN_SECRET || "aromapro-refresh-dev-secret";
export const ACCESS_TOKEN_EXPIRY = process.env.ACCESS_TOKEN_EXPIRY || "15m";
export const REFRESH_TOKEN_EXPIRY = process.env.REFRESH_TOKEN_EXPIRY || "7d";
export const ACCESS_TOKEN_MS = durationToMs(ACCESS_TOKEN_EXPIRY, 15 * 60_000);
export const REFRESH_TOKEN_MS = durationToMs(
  REFRESH_TOKEN_EXPIRY,
  7 * 86_400_000,
);

export function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function generateAccessToken(admin, jti = crypto.randomUUID()) {
  return jwt.sign(
    { id: String(admin._id), email: admin.email, tokenType: "access", jti },
    ACCESS_TOKEN_SECRET,
    { expiresIn: ACCESS_TOKEN_EXPIRY },
  );
}

// Refresh token is a JWT (so it can be verified statelessly) + random jti.
// Only its SHA-256 hash is stored in DB, which allows rotation & revocation.
export function generateRefreshToken(admin) {
  const jti = crypto.randomUUID();
  const token = jwt.sign(
    { id: String(admin._id), tokenType: "refresh", jti },
    REFRESH_TOKEN_SECRET,
    { expiresIn: REFRESH_TOKEN_EXPIRY },
  );
  return { token, tokenHash: hashToken(token) };
}

export function verifyRefreshToken(token) {
  const payload = jwt.verify(token, REFRESH_TOKEN_SECRET);
  if (payload.tokenType !== "refresh")
    throw new Error("Invalid refresh token type");
  return payload;
}
