import express from "express";
import helmet from "helmet";
import apiRoutes from "./routes/index.js";

const app = express();

app.use(helmet());
app.use(express.json());

app.use("/api/v1", apiRoutes);

app.get("/", (req, res) => {
	res.json({ message: "home route" });
});

export default app;
