import User from "../models/users.models.js";

const adminMiddleware = async (req, res, next) => {
	if (!req.user) {
		return res.status(401).json({ message: "Unauthorized" });
	}

	if (req.user.role !== "admin") {
		return res
			.status(403)
			.json({ message: "forbidden: admin access required" });
	}

	next();
};

export default adminMiddleware;
