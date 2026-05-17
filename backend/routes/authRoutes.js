import express from "express";
import { googleAuth, me } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/google", googleAuth);
router.get("/me", protect, me);

export default router;
