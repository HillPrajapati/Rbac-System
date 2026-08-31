require("dotenv").config();

const express = require("express");
const cors = require("cors");

require('dotenv').config()


const connectDB = require("./config/db");
const schoolRoute = require("./routes/schoolRoute");
const branchRoute = require("./routes/branchRoute");
const standardRoute = require("./routes/standardRoute");
const divisionRoute = require("./routes/divisionRoute");
const dayRoute = require("./routes/dayRoute");
const periodRoute = require("./routes/periodRoute");
const subjectRoute = require("./routes/subjectRoute");
const teacherRoute = require("./routes/teacherRoute");
const userProfilehRoute = require("./routes/userProfileRoute");
const roleRoute = require("./routes/roleRoute");
const departmentRoute = require("./routes/departmentRoute");
const registerLoginRoute = require("./routes/registerRoute");
const moduleRoute = require('./routes/moduleRoute')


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
app.use("/api/userProfile", userProfilehRoute );
app.use("/api/role", roleRoute );
app.use("/api/department", departmentRoute );
app.use("/api/register-login", registerLoginRoute );
app.use("/api/module", moduleRoute );



app.get("/", (req, res) => {
    res.send("School Management API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});



// steps for debugger
// 1. frontend ma debuggger lagain kya event ma error ayi che tya degug gkrin frontend clear krvanu
// 2. pchi e check krvanu frontend thi data jai ryo e brabr data jai ryo che ...e debug krin jovanu 
// 3. haa brabr jai ryo che to backend ma debugger lagavanu ...ke e no ej data backend ma ayi ryo che 
// 4. if backend ma ayi ryo che to bakend na flow uper debugger lagavanu step by step
// 5. jya sudhi res.status 200 na ave tya sudhi test krta code sudharvano ...then after debugger complte thse 