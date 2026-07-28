import mongoose, { Schema, Document } from "mongoose";

interface ProxyConfig extends Document {
  serviceName: string;
  localPort: number;
  publicUrl?: string;
  userId: string;
  status: "active" | "idle" | "paused";
}

const proxyConfigSchema = new Schema({
  serviceName: { type: String, required: true },
  localPort: { type: Number, required: true, unique: true },
  publicUrl: String,
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: ["active", "idle", "paused"], default: "active" }
}, { timestamps: true });

export const ProxyConfig = mongoose.model<ProxyConfig>("ProxyConfig", proxyConfigSchema);
