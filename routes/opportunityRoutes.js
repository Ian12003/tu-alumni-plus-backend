const express = require("express");
const router = express.Router();
const multer = require("multer");
const { submitOpportunity, listOpportunities } = require("../controllers/opportunityController");
const { verifyToken } = require("../middleware/authMiddleware"); 
const path = require("path");
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    const filename = file.fieldname + "-" + uniqueSuffix + ext;
    cb(null, filename);
  },
});

const upload = multer({ storage });


router.post("/",verifyToken, upload.single("document"), submitOpportunity);

router.get("/", listOpportunities);

module.exports = router;
