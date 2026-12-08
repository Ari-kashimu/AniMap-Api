import { getAnimeIds } from "./mapping.controller.js";
import { Router } from "express";

const router = Router();

router.get("/:id", getAnimeIds);

export default router;
