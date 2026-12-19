import mongoose from "mongoose";

const refreshTokenSchema = new mongoose.Schema(
  {
    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
      index: true,
    },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
    createdByIp: { type: String, default: "" },
  },
  { timestamps: true },
);

export default mongoose.model("RefreshToken", refreshTokenSchema);
