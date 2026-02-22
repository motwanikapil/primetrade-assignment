import Router from "express";
import authRoutes from "./auth.routes.js";
import notesRoutes from "./notes.routes.js";
import authMiddleware from "../middlewares/auth.middlewares.js";

const router = Router();

router.use("/", authRoutes);
router.use("/notes", authMiddleware, notesRoutes);

export default router;
