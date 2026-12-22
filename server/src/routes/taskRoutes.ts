import express from "express";

import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../controllers/taskController";

import { protect } from "../middleware/authMiddleware";

const router = express.Router();

// All task routes require authentication
router.use(protect);

// Create a task
router.post("/", createTask);

// Get all tasks
router.get("/", getTasks);

// Update a task
router.put("/:id", updateTask);

// Delete a task
router.delete("/:id", deleteTask);

export default router;
