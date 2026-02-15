const mongoose = require("mongoose");
const { isAlphaNumeric, isAlpha, isPhone } = require("../utils/validators");

const procurementSchema = new mongoose.Schema(
  {
    produceName: { type: String, required: true, match: isAlphaNumeric, trim: true },
    date: { type: String, required: true },
    tonnageKg: { type: Number, required: true, min: 100 },
    costUgX: { type: Number, required: true, min: 10000 },
    dealerName: { type: String, required: true, minlength: 2, match: isAlphaNumeric, trim: true },
    contact: { type: String, required: true, match: isPhone },
    sellingPriceUgX: { type: Number, required: true, min: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Procurement", procurementSchema);
