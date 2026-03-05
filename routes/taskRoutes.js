const express = require("express");
const router = express.Router();

let tasks = [
  {
    id: 1,
    title: "Learn Express",
    description: "Practice middleware",
    status: "pending",
  },
];

let nextId = 2;

// GET ALL TASKS
router.get("/", (req, res) => {
  const { status, search } = req.query;
  let filteredTasks = tasks;

  if (status) {
    filteredTasks = filteredTasks.filter((t) => t.status === status);
  }

  if (search) {
    filteredTasks = filteredTasks.filter((t) =>
      t.title.toLowerCase().includes(search.toLowerCase()),
    );
  }

  res.render("tasks/index", { tasks: filteredTasks });
});

// NEW TASK FORM
router.get("/new", (req, res) => {
  res.render("tasks/new");
});

// CREATE TASK
router.post("/", (req, res) => {
  const { title, description, status } = req.body;

  if (!title) {
    return res.status(400).send("Title is required");
  }

  const newTask = {
    id: nextId++,
    title,
    description,
    status,
  };

  tasks.push(newTask);
  res.redirect("/tasks");
});

// SHOW TASK
router.get("/:id", (req, res, next) => {
  const task = tasks.find((t) => t.id === parseInt(req.params.id));

  if (!task) {
    return next({ status: 404, message: "Task Not Found" });
  }

  res.render("tasks/show", { task });
});

// EDIT FORM
router.get("/:id/edit", (req, res, next) => {
  const task = tasks.find((t) => t.id === parseInt(req.params.id));

  if (!task) {
    return next({ status: 404, message: "Task Not Found" });
  }

  res.render("tasks/edit", { task });
});

// UPDATE TASK
router.put("/:id", (req, res, next) => {
  const task = tasks.find((t) => t.id === parseInt(req.params.id));

  if (!task) {
    return next({ status: 404, message: "Task Not Found" });
  }

  task.title = req.body.title;
  task.description = req.body.description;
  task.status = req.body.status;

  res.redirect("/tasks");
});

// DELETE TASK
router.delete("/:id", (req, res, next) => {
  const index = tasks.findIndex((t) => t.id === parseInt(req.params.id));

  if (index === -1) {
    return next({ status: 404, message: "Task Not Found" });
  }

  tasks.splice(index, 1);
  res.redirect("/tasks");
});

module.exports = router;
