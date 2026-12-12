import { getAnimeIds } from "./mapping.controller.js";
import { getBatch } from "./mapping-batch.controller.js";
import { Router } from "express";

const router = Router();

// For multiple Anime
router.post("/batch", getBatch);

// Handle incorrect GET requests on batch
router.get("/batch", (req, res) => {
    return res.status(405).json({
        success: false,
        message: "Method not allowed. Please use POST to access batch mapping.",
    });
});

// For single Anime
router.get("/:id", getAnimeIds);

export default router;
