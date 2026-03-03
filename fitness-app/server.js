const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");
require("dotenv").config();

const { initPool, closePool } = require("./config/db");

const userRoutes = require("./routes/user");
const dietRoutes = require("./routes/diet");
const workoutRoutes = require("./routes/workout");
const sessionRoutes = require("./routes/session");
const personalRoutes = require("./routes/personal");
const chatRoutes = require("./routes/chat");
const healthRoutes = require("./routes/health");
const progressRoutes = require("./routes/progress");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (_, res) => {
  res.json({ message: "Fitness App backend is running" });
});

app.use("/api/users", userRoutes);
app.use("/api/diet", dietRoutes);
app.use("/api/workout", workoutRoutes);
app.use("/api/session", sessionRoutes);
app.use("/api/personal", personalRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/health", healthRoutes);
app.use("/api/progress", progressRoutes);

(async () => {
  try {
    await initPool();
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  } catch (err) {
    console.error("Failed to start server", err);
    process.exit(1);
  }
})();

process.on("SIGINT", async () => {
  try {
    await closePool();
  } finally {
    process.exit(0);
  }
});
