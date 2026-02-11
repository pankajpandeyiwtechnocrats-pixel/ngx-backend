import { Response } from "express"
import Transaction from "../models/Transaction.model"
import { Request } from "express"

/**
 * POST /api/transactions/deposit
 */
export const createDeposit = async (req: Request, res: Response) => {
  try {
    /* ---------- AUTH CHECK ---------- */
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized: user not found",
      })
    }

    const {
      amountInr,
      amountUsd,
      transactionId,
      paymentMethod,
    } = req.body

    /* ---------- VALIDATION ---------- */
    if (
      !amountInr ||
      !amountUsd ||
      !transactionId ||
      !paymentMethod
    ) {
      return res.status(400).json({
        message: "Missing required fields",
      })
    }

    /* ---------- CREATE TRANSACTION ---------- */
    const transaction = await Transaction.create({
      userId: req.user.id,
      userEmail: req.user.email,
      userFullName: req.user.fullName,

      amountInr: Number(amountInr),
      amountUsd: Number(amountUsd),

      transactionId,
      paymentMethod,

      transactionType: "deposit",
      status: "Pending",
      remarks: null,
    })

    return res.status(201).json({
      message: "Deposit submitted successfully",
      transaction,
    })
  } catch (error) {
    console.error("CREATE DEPOSIT ERROR:", error)
    return res.status(500).json({
      message: "Internal server error",
    })
  }
}



export const getMyTransactions = async (
  req: Request,
  res: Response
) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const transactions = await Transaction.find({
      userId: req.user.id,
    })
      .sort({ createdAt: -1 }) // latest first
      .lean()

    return res.status(200).json({
      transactions,
    })
  } catch (error) {
    console.error("GET TRANSACTIONS ERROR:", error)
    return res.status(500).json({
      message: "Failed to fetch transactions",
    })
  }
}
