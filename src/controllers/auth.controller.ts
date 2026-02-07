import { Request, Response } from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import User from "../models/User.model"
import geoip from "geoip-lite"
import UAParser from "ua-parser-js"


export const register = async (req: Request, res: Response) => {
  try {
    const { fullName, email, phone, password } = req.body

    if (!email || !password || !fullName) {
      return res.status(400).json({ message: "Missing required fields" })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    // 🌍 Capture IP address
    const ip =
      (req.headers["x-forwarded-for"] as string)?.split(",")[0] ||
      req.socket.remoteAddress ||
      ""

    // 🌐 Get geo location from IP
    const geo = geoip.lookup(ip)
    // 🖥 Parse device info
    const parser = new UAParser(req.headers["user-agent"])
    const device = parser.getResult()

    const deviceType = device.device.type || "desktop"
    const browser = device.browser.name
    const browserVersion = device.browser.version
    const os = device.os.name
    const osVersion = device.os.version
    const userAgent = req.headers["user-agent"]



    const user = await User.create({
      fullName,
      email,
      phone,
      password: hashedPassword,

      ipAddress: ip,
      latitude: geo?.ll?.[0],
      longitude: geo?.ll?.[1],
      city: geo?.city,
      state: geo?.region,
      country: geo?.country,
      // 🖥 Device
        deviceType,
        browser,
        browserVersion,
        os,
        osVersion,
        userAgent,
    })

    res.status(201).json({
      message: "Signup successful",
      userId: user._id
    })
  } catch (error) {
    res.status(500).json({ message: "Signup failed", error })
  }
}

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" })
    }

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" })
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" }
    )

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        balance: user.balance,
      },
    })
  } catch (error) {
    console.error("Login error:", error)
    res.status(500).json({ message: "Login failed" })
  }
}
