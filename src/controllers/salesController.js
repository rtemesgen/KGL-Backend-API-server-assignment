const CashSale = require("../models/CashSale");
const CreditSale = require("../models/CreditSale");

const createCashSale = async (req, res, next) => {
  try {
    const record = await CashSale.create({
      ...req.body,
      createdBy: req.user._id
    });
    console.log(`cash sale created: ${record._id} by ${req.user.email || req.user._id}`);
    return res.status(201).json(record);
  } catch (err) {
    return next(err);
  }
};

const listCashSales = async (req, res, next) => {
  try {
    const records = await CashSale.find().sort({ createdAt: -1 });
    console.log(`cash sales list: ${records.length} records`);
    return res.json(records);
  } catch (err) {
    return next(err);
  }
};

const createCreditSale = async (req, res, next) => {
  try {
    const record = await CreditSale.create({
      ...req.body,
      createdBy: req.user._id
    });
    console.log(`credit sale created: ${record._id} by ${req.user.email || req.user._id}`);
    return res.status(201).json(record);
  } catch (err) {
    return next(err);
  }
};

const listCreditSales = async (req, res, next) => {
  try {
    const records = await CreditSale.find().sort({ createdAt: -1 });
    console.log(`credit sales list: ${records.length} records`);
    return res.json(records);
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  createCashSale,
  listCashSales,
  createCreditSale,
  listCreditSales
};
