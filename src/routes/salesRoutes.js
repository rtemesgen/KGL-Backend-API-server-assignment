const express = require("express");
const { body } = require("express-validator");
const validateRequest = require("../middleware/validate");
const { requireAuth, requireRole } = require("../middleware/auth");
const {
  createCashSale,
  listCashSales,
  createCreditSale,
  listCreditSales
} = require("../controllers/salesController");
const { isAlphaNumeric, isAlpha, isPhone, isNin } = require("../utils/validators");

const router = express.Router();

/**
 * @swagger
 * /sales/cash:
 *   post:
 *     summary: Record a cash sale
 *     tags: [Sales]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CashSale'
 *     responses:
 *       201:
 *         description: Created
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.post(
  "/cash",
  requireAuth,
  requireRole("SalesAgent"),
  [
    body("produceName").matches(isAlphaNumeric),
    body("tonnageKg").isInt({ min: 1 }),
    body("amountPaidUgX").isInt({ min: 10000 }),
    body("buyerName").matches(isAlphaNumeric).isLength({ min: 2 }),
    body("salesAgentName").matches(isAlphaNumeric).isLength({ min: 2 }),
    body("date").notEmpty(),
  ],
  validateRequest,
  createCashSale
);

/**
 * @swagger
 * /sales/cash:
 *   get:
 *     summary: List cash sales
 *     tags: [Sales]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 *       401:
 *         description: Unauthorized
 */
router.get("/cash", requireAuth, requireRole("SalesAgent"), listCashSales);

/**
 * @swagger
 * /sales/credit:
 *   post:
 *     summary: Record a credit sale
 *     tags: [Sales]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreditSale'
 *     responses:
 *       201:
 *         description: Created
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.post(
  "/credit",
  requireAuth,
  requireRole("SalesAgent"),
  [
    body("buyerName").matches(isAlphaNumeric).isLength({ min: 2 }),
    body("contacts").matches(isPhone),
    body("amountDueUgX").isInt({ min: 1000 }),
    body("salesAgentName").matches(isAlphaNumeric).isLength({ min: 2 }),
    body("dueDate").notEmpty(),
    body("produceName").matches(isAlphaNumeric),
    body("tonnageKg").isInt({ min: 1 }),
  ],
  validateRequest,
  createCreditSale
);

/**
 * @swagger
 * /sales/credit:
 *   get:
 *     summary: List credit sales
 *     tags: [Sales]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 *       401:
 *         description: Unauthorized
 */
router.get("/credit", requireAuth, requireRole("SalesAgent"), listCreditSales);

module.exports = router;
