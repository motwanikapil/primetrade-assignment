import express from "express";
import helmet from "helmet";
import apiRoutes from "./routes/index.js";
import cors from 'cors';

const app = express();

const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

app.use(helmet());
app.use(cors({ origin: FRONTEND_URL }))
app.use(express.json());

app.use("/api/v1", apiRoutes);

export default app;
