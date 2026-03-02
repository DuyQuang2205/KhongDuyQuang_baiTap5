const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");

dotenv.config(); // Đọc file .env
connectDB();     // Kết nối MongoDB

const app = express();
app.use(express.json()); // Cho phép đọc JSON từ request body

// Routes
app.use("/api/roles", require("./src/routes/roleRoutes"));
app.use("/api/users", require("./src/routes/userRoutes"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server chạy tại http://localhost:${PORT}`));