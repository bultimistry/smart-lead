import express from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/error.middlewares";

import authRoutes from "./routes/auth.routes";
import leadRoutes from "./routes/lead.routes";

const app = express();
app.use(errorHandler)

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);

export default app;