import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import authRoutes from "./routes/auth";
import projectRoutes from "./routes/projects";
import verificationRoutes from "./routes/verifications";
import creditRoutes from "./routes/credits";
import merchantRoutes from "./routes/merchants";
import paymentRoutes from "./routes/payments";
import analyticsRoutes from "./routes/analytics";

export const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 4003;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_, res) => res.json({ status: "ok", service: "ecoflow-api" }));

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/verifications", verificationRoutes);
app.use("/api/credits", creditRoutes);
app.use("/api/merchants", merchantRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/analytics", analyticsRoutes);

app.listen(PORT, () => console.log(`🌿 EcoFlow API running on port ${PORT}`));
