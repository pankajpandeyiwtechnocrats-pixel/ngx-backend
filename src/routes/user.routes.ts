import { Router } from "express"
import { protect } from "../middleware/auth.middleware"
import { getMyProfile } from "../controllers/user.controller"


const router = Router()

router.get("/me", protect, getMyProfile)
router.get("/me", protect, (req, res) => {
  res.json({ message: "Protected data access granted" })
})

export default router
