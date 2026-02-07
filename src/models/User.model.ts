import mongoose, { Schema, Document } from "mongoose"

export interface IUser extends Document {
  fullName: string
  email: string
  phone?: string
  password: string
  balance: number

  ipAddress?: string
  latitude?: number
  longitude?: number
  city?: string
  state?: string
  country?: string

}

const UserSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    password: { type: String, required: true },
    balance: { type: Number, default: 0 },

    ipAddress: { type: String },
    latitude: { type: Number },
    longitude: { type: Number },
    city: { type: String },
    state: { type: String },
    country: { type: String },
    
    deviceType: { type: String },
    browser: { type: String },
    browserVersion: { type: String },
    os: { type: String },
    osVersion: { type: String },
    userAgent: { type: String },

  },
  { timestamps: true }
)

/**
 * 👇 IMPORTANT PART
 * 3rd argument forces collection name
 */
export default mongoose.model<IUser>(
  "User",
  UserSchema,
  "leadregister"
)
