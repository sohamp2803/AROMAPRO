import express from "express";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";
import RefreshToken from "../models/RefreshToken.js";
import requireAuth from "../middleware/auth.js";
import {
  ACCESS_TOKEN_MS,
  REFRESH_TOKEN_MS,
  generateAccessToken,
  generateRefreshToken,
  hashToken,
  verifyRefreshToken,
} from "../utils/token.js";

const router = express.Router();

function adminPublic(admin) {
  return { id: String(admin._id), email: admin.email, name: admin.name };
}

async function issueTokens(admin, req) {
  const accessToken = generateAccessToken(admin);
  const { token: refreshToken, tokenHash } = generateRefreshToken(admin);

  await RefreshToken.create({
    admin: admin._id,
    tokenHash,
    expiresAt: new Date(Date.now() + REFRESH_TOKEN_MS),
    createdByIp: req.ip || "",
  });

  return {
    accessToken,
    refreshToken,
    expiresIn: Math.floor(ACCESS_TOKEN_MS / 1000),
  };
}

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const admin = await Admin.findOne({ email: String(email).toLowerCase().trim() });
    if (!admin) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const tokens = await issueTokens(admin, req);

    return res.json({ ...tokens, admin: adminPublic(admin) });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// POST /api/auth/refresh  { refreshToken }  -> rotates refresh token
router.post("/refresh", async (req, res) => {
  try {
    const { refreshToken } = req.body || {};
    if (!refreshToken) {
      return res.status(400).json({ message: "Refresh token is required" });
    }

    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      return res.status(401).json({ message: "Invalid or expired refresh token" });
    }

    const tokenHash = hashToken(refreshToken);
    const stored = await RefreshToken.findOne({ tokenHash, admin: payload.id });

    if (!stored || stored.expiresAt.getTime() < Date.now()) {
      if (stored) await RefreshToken.deleteOne({ _id: stored._id });
      return res.status(401).json({ message: "Refresh token revoked or expired" });
    }

    // Rotate: revoke the used refresh token, issue a fresh pair.
    await RefreshToken.deleteOne({ _id: stored._id });

    const admin = await Admin.findById(payload.id);
    if (!admin) {
      return res.status(401).json({ message: "Admin not found" });
    }

    const tokens = await issueTokens(admin, req);
    return res.json({ ...tokens, admin: adminPublic(admin) });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// POST /api/auth/logout  { refreshToken } (optional) -> revoke that token (and all if none given)
router.post("/logout", requireAuth, async (req, res) => {
  try {
    const { refreshToken } = req.body || {};
    if (refreshToken) {
      await RefreshToken.deleteOne({ tokenHash: hashToken(refreshToken) });
    } else {
      await RefreshToken.deleteMany({ admin: req.admin.id });
    }
    return res.json({ message: "Logged out" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// GET /api/auth/me (requires valid access token)
router.get("/me", requireAuth, async (req, res) => {
  const admin = await Admin.findById(req.admin.id).select("_id email name");
  if (!admin) return res.status(401).json({ message: "Admin not found" });
  return res.json({ admin: adminPublic(admin) });
});

export default router;
