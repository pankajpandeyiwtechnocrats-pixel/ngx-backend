import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import User from "../models/User.model"

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Not authorized" })
    }

    const token = authHeader.split(" ")[1]

    const decoded: any = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    )

    const user = await User.findById(decoded.id).select(
      "_id fullName email"
    )

    if (!user) {
      return res.status(401).json({ message: "User not found" })
    }

    /* ✅ THIS IS THE KEY LINE */
    req.user = {
      id: user._id.toString(),
      email: user.email,
      fullName: user.fullName,
    }

    next()
  } catch (error) {
    console.error("AUTH ERROR:", error)
    return res.status(401).json({ message: "Token invalid" })
  }
}
