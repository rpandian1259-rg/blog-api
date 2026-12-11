const express = require("express");
const connectDB = require("./config/db");
const blogRoutes = require("./routes/test-blog");
const errorMiddleware = require("./middleware/errorMiddleware");
require("dotenv").config();

const app = express();

app.use(express.json());

// Routes
app.use("/", blogRoutes);

// Common Error Middleware
app.use(errorMiddleware);

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`server running on ${PORT}`);
    });
  } catch (error) {
    console.log("server startup failed:", error.message);
    process.exit(1);
  }
};

// Start the application
startServer();
