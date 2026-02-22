import User from "../models/users.models.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
	try {
		let { email, password } = req.body;

		if (!email?.trim()) return res.json({ message: "enter valid email" });

		if (!password?.trim())
			return res.status(401).json({ message: "enter valid password" });

		const passwordRegex =
			/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;

		if (!passwordRegex.test(password)) {
			return res.status(400).json({
				message:
					"Password must be 8+ characters, include uppercase, lowercase and a number",
			});
		}

		const user = await User.findOne({ email });

		if (!user)
			return res.status(401).json({ message: "invalid credentials" });

		const isMatch = await bcrypt.compare(password, user.password);

		if (!isMatch)
			return res.status(401).json({ message: "invalid credentials" });

		const token = jwt.sign(
			{
				id: user._id,
				role: user.role,
			},
			process.env.JWT_SECRET,
			{
				expiresIn: process.env.JWT_EXPIRES_IN,
			},
		);

		return res.status(200).json({ message: "login successful", token });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

export const signup = async (req, res) => {
	try {
		let { name, email, password } = req.body;

		if (!name || name?.trim() === "")
			return res.json({ message: "enter valid name" });

		if (!email || email?.trim() === "")
			return res.json({ message: "enter valid email" });

		if (!password || password?.trim() === "")
			return res.json({ message: "enter valid password" });

		let user = await User.findOne({ email });

		if (user)
			return res.status(400).json({ message: "user already exists" });

		user = await User.create({ name, email, password });

		return res.status(201).json({ message: "user signed up successfully" });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};
