const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const taskRoutes = require("./routes/taskRoutes");
const logger = require("./middleware/logger");
require('dotenv').config();

const app = express();

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride("_method"));
app.use(logger);

// Routes
app.get("/", (req, res) => {
  res.render("partials/header");
});

app.use("/tasks", taskRoutes);

// 404 Middleware
app.use((req, res) => {
  res.status(404).render("error", { message: "Page Not Found" });
});

// Global Error Handler
app.use((err, req, res, next) => {
  res.status(err.status || 500).render("error", { message: err.message });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
