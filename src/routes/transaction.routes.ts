import { Router } from "express"
import { createDeposit, getMyTransactions, } from "../controllers/transaction.controller"
import { protect } from "../middleware/auth.middleware"

const router = Router()
console.log("createDeposit:", createDeposit)

router.post("/deposit", protect, createDeposit)
router.get("/my", protect, getMyTransactions)

export default router
