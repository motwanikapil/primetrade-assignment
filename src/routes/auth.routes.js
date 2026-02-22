import { Router } from "express";
import { login, signup } from "../controllers/auth.controllers.js";
import {
	signupValidator,
	loginValidator,
} from "../validators/auth.validators.js";
import validationMiddleware from "../middlewares/validate.middlewares.js";

const router = Router();

router.post("/login", loginValidator, validationMiddleware, login);
router.post("/signup", signupValidator, validationMiddleware, signup);

export default router;
