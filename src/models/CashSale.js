const mongoose = require("mongoose");
const { isAlphaNumeric } = require("../utils/validators");

const cashSaleSchema = new mongoose.Schema(
  {
    produceName: { type: String, required: true, match: isAlphaNumeric, trim: true },
    tonnageKg: { type: Number, required: true, min: 1 },
    amountPaidUgX: { type: Number, required: true, min: 10000 },
    buyerName: { type: String, required: true, minlength: 2, match: isAlphaNumeric, trim: true },
    salesAgentName: { type: String, required: true, minlength: 2, match: isAlphaNumeric, trim: true },
    date: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("CashSale", cashSaleSchema);
