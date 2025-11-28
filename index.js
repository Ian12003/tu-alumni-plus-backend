const express = require('express');
const path = require('path');
const dotenv = require("dotenv");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 5000;
const { connectDB, getDB } = require("./db");

dotenv.config();

app.use(cors({
  origin: ["http://localhost:5173", "https://your-vercel-domain.vercel.app"],
  credentials: true
}));
app.use(express.json({ limit: "10mb" })); 
app.use(express.urlencoded({ limit: "10mb", extended: true }));

const authRoutes = require("./routes/authRoutes");
app.use("/api", authRoutes);

const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);

const connectRoutes = require("./routes/connectRoutes");
app.use("/api/connect", connectRoutes);

const transcriptRoutes = require("./routes/transcriptRoutes");
app.use("/api/transcript", transcriptRoutes);

const achievementRoutes = require("./routes/achievementRoutes");
app.use("/api/achievements", achievementRoutes);

const mentorRoutes = require("./routes/mentorRoutes");
app.use("/api/mentors", mentorRoutes);

const opportunityRoutes = require("./routes/opportunityRoutes");
app.use("/api/opportunities", opportunityRoutes);

const paybackRoutes = require("./routes/paybackRoutes");
app.use("/api/paybacks", paybackRoutes);

const schoolRoutes = require("./routes/schoolRoutes");
app.use("/api/schools", schoolRoutes);

const departmentRoutes = require("./routes/departmentRoutes");
app.use("/api/departments", departmentRoutes);

const upcomingRoutes = require("./routes/upcomingRoutes");
app.use("/api/upcoming", upcomingRoutes);

const blogRoutes = require("./routes/blogRoutes");
app.use("/api/blog", blogRoutes);

const alumniRoutes = require("./routes/alumniRoutes");
app.use("/api/alumni", alumniRoutes);

const passwordRoutes = require("./routes/passwordRoutes");
app.use("/api/password", passwordRoutes);

const adminPasswordRoutes = require("./routes/adminPasswordRoutes");
app.use("/api/admin/password", adminPasswordRoutes);

const fileRoutes = require("./routes/fileRoutes");
app.use("/files", fileRoutes);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const reportRoutes = require("./routes/reportRoutes");
app.use("/api/reports", reportRoutes);

(async () => {
  try {
    await connectDB();
    const db = getDB();
    // const admins = await db.collection("admins").find({}).toArray();
    // console.log("Admins data:", admins);
    
    // app.use("/", (req, res, next) => {  res.send("express server");  })
    // ✅ Serve the React build from frontend/dist
    app.use(express.static(path.join(__dirname, "../frontend/dist")));
    app.get("/*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
      });


    app.listen(PORT, () => {
      console.log(`✅ Server running at http://localhost:${PORT}`);
    });

  } catch (err) {
    console.error("❌ Error starting server:", err);
    process.exit(1);
  }
})();
