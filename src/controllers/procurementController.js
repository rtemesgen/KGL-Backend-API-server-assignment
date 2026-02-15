const Procurement = require("../models/Procurement");

const createProcurement = async (req, res, next) => {
  try {
    const record = await Procurement.create({
      ...req.body,
      createdBy: req.user._id
    });
    console.log(`procurement created: ${record._id} by ${req.user.email || req.user._id}`);
    return res.status(201).json(record);
  } catch (err) {
    return next(err);
  }
};

const listProcurements = async (req, res, next) => {
  try {
    const records = await Procurement.find().sort({ createdAt: -1 });
    console.log(`procurement list: ${records.length} records`);
    return res.json(records);
  } catch (err) {
    return next(err);
  }
};

module.exports = { createProcurement, listProcurements };
