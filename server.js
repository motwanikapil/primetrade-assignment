import http from "http";
import dotenv from "dotenv";

import connectDb from "./src/config/db.js";
import app from "./src/app.js";

dotenv.config();

const PORT = process.env.PORT || 4000;

async function startServer() {
	try {
		await connectDb();
		const server = http.createServer(app);

		server.listen(PORT, () => {
			console.log(`Server is running on port ${PORT}`);
		});
	} catch (error) {
		console.error(`Startup failed: `, error.message);
		process.exit(1);
	}
}

startServer();
