import mongoose, { Schema, Document } from "mongoose";

interface SSHSession extends Document {
  userId: string;
  host: string;
  port: number;
  startTime: Date;
  endTime?: Date;
  status: "active" | "ended";
}

const sshSessionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  host: { type: String, required: true },
  port: { type: Number, required: true },
  startTime: { type: Date, default: Date.now },
  endTime: Date,
  status: { type: String, enum: ["active", "ended"], default: "active" }
}, { timestamps: true });

export const SSHSession = mongoose.model<SSHSession>("SSHSession", sshSessionSchema);
