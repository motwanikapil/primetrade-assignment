import { body } from "express-validator";

export const signupValidator = [
	body("name").trim().notEmpty().withMessage("name is required"),
	body("email").trim().isEmail().withMessage("valid email is required"),
	body("password")
		.isLength({ min: 8 })
		.withMessage("password must be atleast 8 characters")
		.matches(/[A-Z]/)
		.withMessage("password must contain one uppercase letter")
		.matches(/[a-z]/)
		.withMessage("password must contain one lowercase letter")
		.matches(/\d/)
		.withMessage("password must contain one number"),
];

export const loginValidator = [
	body("email").trim().isEmail().withMessage("valid email is required"),
	body("password").notEmpty().withMessage("password is required"),
];
