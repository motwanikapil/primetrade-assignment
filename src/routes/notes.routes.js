import {
	getAllNotes,
	add,
	remove,
	update,
} from "../controllers/note.controllers.js";
import { Router } from "express";
import adminMiddleware from "../middlewares/admin.middlewares.js";

const router = Router();

router.get("/", getAllNotes);
router.post("/", adminMiddleware, add);
router.put("/:id", adminMiddleware, update);
router.delete("/:id", adminMiddleware, remove);

export default router;
