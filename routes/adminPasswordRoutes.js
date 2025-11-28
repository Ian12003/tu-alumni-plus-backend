const express = require("express");
const router = express.Router();
const {
  forgotPasswordAdmin,
  verifyCodeAdmin,
  resetPasswordAdmin,
} = require("../controllers/adminPasswordController");

router.post("/forgot-password", forgotPasswordAdmin);
router.post("/verify-code", verifyCodeAdmin);
router.post("/reset-password", resetPasswordAdmin);

module.exports = router;
