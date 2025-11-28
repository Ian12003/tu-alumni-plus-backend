const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer({ dest: "uploads/" });
const { submitPayback, listPaybacks } = require("../controllers/paybackController");
const { verifyToken } = require("../middleware/authMiddleware"); 

router.post("/", verifyToken, upload.single("screenshot"), submitPayback);
router.get("/", listPaybacks);

module.exports = router;
