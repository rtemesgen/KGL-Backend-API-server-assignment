const mongoose = require("mongoose");
const { isAlphaNumeric, isAlpha, isPhone, isNin } = require("../utils/validators");

const creditSaleSchema = new mongoose.Schema(
  {
    buyerName: { type: String, required: true, minlength: 2, match: isAlphaNumeric, trim: true },
    contacts: { type: String, required: true, match: isPhone },
    amountDueUgX: { type: Number, required: true, min: 1000 },
    salesAgentName: { type: String, required: true, minlength: 2, match: isAlphaNumeric, trim: true },
    dueDate: { type: String, required: true },
    produceName: { type: String, required: true, match: isAlphaNumeric, trim: true },
    tonnageKg: { type: Number, required: true, min: 1 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("CreditSale", creditSaleSchema);
