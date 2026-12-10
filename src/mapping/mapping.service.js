import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Get current file and directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dataset location
const datasetPath = path.resolve(__dirname, "../../data/anime-list-mini.json");

// AniList index location
const indexPath = path.resolve(
    __dirname,
    "../../data/indices/anilist_index.json",
);

// Load dataset into memory
const animeData = JSON.parse(fs.readFileSync(datasetPath, "utf-8"));

// Load Anilist index into memory
const anilistIndex = JSON.parse(fs.readFileSync(indexPath, "utf-8"));

// Anime Lookup Function for Anilist IDs
const getAnimeByAnilistId = (id) => {
    const positionInAnilistIndex = anilistIndex[id]?.["anime-list"];

    // Return Error if not found
    if (!positionInAnilistIndex || positionInAnilistIndex.length === 0) {
        return {
            success: false,
            message: "AniList ID does not exist OR not listed in our index",
            data: null,
        };
    }

    // Return Anime if found
    const anime = positionInAnilistIndex.map((position) => animeData[position]);

    return {
        success: true,
        message: "Anime found successfully",
        data: anime,
    };
};

// Export both
export { getAnimeByAnilistId };
