import jwt from "jsonwebtoken";
import { ACCESS_TOKEN_SECRET } from "../utils/token.js";

export default function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token", code: "TOKEN_MISSING" });
  }

  try {
    const payload = jwt.verify(token, ACCESS_TOKEN_SECRET);
    if (payload.tokenType !== "access") {
      return res.status(401).json({ message: "Not authorized, invalid token type", code: "TOKEN_INVALID" });
    }
    req.admin = payload;
    return next();
  } catch (error) {
    const expired = error?.name === "TokenExpiredError";
    return res.status(401).json({
      message: expired ? "Access token expired" : "Not authorized, token invalid",
      code: expired ? "TOKEN_EXPIRED" : "TOKEN_INVALID",
    });
  }
}
