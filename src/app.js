import express from "express";
import mappingRoutes from "./mapping/mapping.routes.js";
import pkg from "../package.json" with { type: "json" };
import cors from "cors";
import "dotenv/config";

const app = express();

app.use(express.json());
app.use(cors());

// ========= Health Check =========
app.get("/api/v1/health", (req, res) => {
    res.json({ status: "Ok", message: "API is running", version: pkg.version });
});

// ========= Routes =========
app.use("/api/v1/mapping/anilist", mappingRoutes);

// ========= 404 =========
app.use((req, res) => {
    res.status(404).json({ success: false, message: "Route not found" });
});

export default app;
