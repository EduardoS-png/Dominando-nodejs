import express from "express";
import { home, login } from "../controllers/pagesController.js";

const router = express.Router();

router.get("/", home);
router.get("/login", login);

export default router;
