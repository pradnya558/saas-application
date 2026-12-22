import express from "express";

import {
  createProject,
  getProjects,
  updateProject,
  deleteProject,
} from "../controllers/projectController";

import { protect } from "../middleware/authMiddleware";

const router = express.Router();

// All project routes require login
router.use(protect);

// Create project
router.post("/", createProject);

// Get all projects
router.get("/", getProjects);

// Update project
router.put("/:id", updateProject);

// Delete project
router.delete("/:id", deleteProject);

export default router;
