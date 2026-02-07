import { Router } from "express"
import { createDeposit } from "../controllers/transaction.controller"
import { protect } from "../middleware/auth.middleware"

const router = Router()
console.log("createDeposit:", createDeposit)

router.post("/deposit", protect, createDeposit)

export default router
