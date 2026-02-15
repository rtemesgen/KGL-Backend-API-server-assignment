const express = require("express");
const { body } = require("express-validator");
const validateRequest = require("../middleware/validate");
const { requireAuth, optionalAuth } = require("../middleware/auth");
const { registerUser, loginUser, getMe } = require("../controllers/userController");

const router = express.Router();

/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: Create a user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserRegistration'
 *     responses:
 *       201:
 *         description: Created
 *       403:
 *         description: Forbidden
 *       409:
 *         description: Email already exists
 */
router.post(
  "/register",
  optionalAuth,
  [
    body("username").isLength({ min: 2 }),
    body("email").isEmail(),
    body("password").isLength({ min: 6 }),
    body("role").isIn(["Manager", "SalesAgent"])
  ],
  validateRequest,
  registerUser
);

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Login user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Login'
 *     responses:
 *       200:
 *         description: Login success
 *       401:
 *         description: Invalid credentials
 */
router.post(
  "/login",
  [body("email").isEmail(), body("password").notEmpty()],
  validateRequest,
  loginUser
);

/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: Get current user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 *       401:
 *         description: Unauthorized
 */
router.get("/me", requireAuth, getMe);

module.exports = router;
