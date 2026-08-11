require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const schoolRoute = require("./routes/schoolRoute");
const branchRoute = require("./routes/branchRoute");
const standardRoute = require("./routes/standardRoute");
const divisionRoute = require("./routes/divisionRoute");
const dayRoute = require("./routes/dayRoute");
const periodRoute = require("./routes/periodRoute");
const subjectRoute = require("./routes/subjectRoute");
const teacherRoute = require("./routes/teacherRoute");
const userAuthRoute = require("./routes/userAuthRoute");
const userProfilehRoute = require("./routes/userProfileRoute");
const roleRoute = require("./routes/roleRoute");
const departmentRoute = require("./routes/departmentRoute");



const app = express();

// Database Connection
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/schools", schoolRoute);
app.use("/api/branch", branchRoute );
app.use("/api/standard", standardRoute );
app.use("/api/division", divisionRoute );
app.use("/api/day", dayRoute );
app.use("/api/period", periodRoute );
app.use("/api/subject", subjectRoute );
app.use("/api/teacher", teacherRoute );
app.use("/api/userAuth", userAuthRoute );
app.use("/api/userProfile", userProfilehRoute );
app.use("/api/role", roleRoute );
app.use("/api/department", departmentRoute );



app.get("/", (req, res) => {
    res.send("School Management API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});