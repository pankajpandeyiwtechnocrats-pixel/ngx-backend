import { Request, Response } from "express"
import User from "../models/User.model"

export const getMyProfile = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const user = await User.findById(req.user.id).select(
      "fullName email phone country"
    )

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    return res.status(200).json({ user })
  } catch (error) {
    console.error("GET PROFILE ERROR:", error)
    return res.status(500).json({ message: "Server error" })
  }
}
