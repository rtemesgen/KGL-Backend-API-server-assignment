const express = require("express");
const { body } = require("express-validator");
const validateRequest = require("../middleware/validate");
const { requireAuth, requireRole } = require("../middleware/auth");
const { createProcurement, listProcurements } = require("../controllers/procurementController");
const { isAlphaNumeric, isAlpha, isPhone } = require("../utils/validators");

const router = express.Router();

/**
 * @swagger
 * /procurement:
 *   post:
 *     summary: Record produce procurement
 *     tags: [Procurement]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Procurement'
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
  "/",
  requireAuth,
  requireRole("Manager"),
  [
    body("produceName").matches(isAlphaNumeric),
    body("date").notEmpty(),
    body("tonnageKg").isInt({ min: 100 }),
    body("costUgX").isInt({ min: 10000 }),
    body("dealerName").matches(isAlphaNumeric).isLength({ min: 2 }),
    body("contact").matches(isPhone),
    body("sellingPriceUgX").isInt({ min: 0 })
  ],
  validateRequest,
  createProcurement
);

/**
 * @swagger
 * /procurement:
 *   get:
 *     summary: List procurement records
 *     tags: [Procurement]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 *       401:
 *         description: Unauthorized
 */
router.get("/", requireAuth, requireRole("Manager"), listProcurements);

module.exports = router;
