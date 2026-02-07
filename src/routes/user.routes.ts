import { Router } from "express"
import { protect } from "../middleware/auth.middleware"

const router = Router()

router.get("/me", protect, (req, res) => {
  res.json({ message: "Protected data access granted" })
})

export default router
