import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { mockFeePayments } from "../data/mockStore.js";

export const getStudentFees = asyncHandler(async (req, res) => {
  const totalAmount = mockFeePayments.reduce((acc, f) => acc + f.amount, 0);
  const paidAmount = mockFeePayments.reduce((acc, f) => acc + f.amountPaid, 0);
  const pendingAmount = totalAmount - paidAmount;

  return res.status(200).json(
    new ApiResponse(
      200,
      { feeRecords: mockFeePayments, summary: { totalAmount, paidAmount, pendingAmount } },
      "Student fee breakdown retrieved."
    )
  );
});

export const simulateFeePayment = asyncHandler(async (req, res) => {
  const { feeId, paymentMethod } = req.body;
  const fee = mockFeePayments.find((f) => f.id === parseInt(feeId, 10));

  if (!fee) {
    throw new ApiError(404, "Fee record not found.");
  }

  fee.status = "paid";
  fee.amountPaid = fee.amount;
  fee.receipt = `REC-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  return res.status(200).json(
    new ApiResponse(200, fee, `Payment of $${fee.amount} processed successfully via ${paymentMethod || "UPI"}.`)
  );
});
