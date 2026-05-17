import express from "express";
import { validateLink } from "../controllers/documentController.js";

const router = express.Router();

router.post("/validate", validateLink);

export default router;
