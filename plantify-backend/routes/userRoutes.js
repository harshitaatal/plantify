// routes/userRoutes.js
import express from "express";
import { getUserProfile, updateUserProfile } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js"; // optional JWT auth

const router = express.Router();

router.get("/profile", protect, getUserProfile); // Get logged in user profile
router.put("/profile", protect, updateUserProfile); // Update profile

export default router;
