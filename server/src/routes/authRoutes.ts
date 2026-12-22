import express from "express";
import { registerUser, loginUser } from "../controllers/authController";
import { protect, AuthRequest } from "../middleware/authMiddleware";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected profile route
router.get("/profile", protect, (req: AuthRequest, res) => {
  res.status(200).json({
    success: true,
    message: "You accessed a protected route!",
    user: req.user,
  });
});

export default router;
