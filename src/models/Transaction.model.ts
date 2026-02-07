import mongoose from "mongoose"

const transactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    userEmail: {
      type: String,
      required: true,
    },
    userFullName: {
      type: String,
      required: true,
    },

    amountInr: {
      type: Number,
      required: true,
    },
    amountUsd: {
      type: Number,
      required: true,
    },

    transactionId: {
      type: String,
      required: true,
    },

    paymentMethod: {
      type: String,
      required: true,
    },

    transactionType: {
      type: String,
      enum: ["deposit", "withdraw"],
      default: "deposit",
    },

    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },

    remarks: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
)

export default mongoose.model("Transaction", transactionSchema)
