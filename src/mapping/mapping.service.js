import fs, { stat } from "node:fs";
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

// ================ Mapping function to Map only one anime by anilist_id ================
const getAnimeByAnilistId = (id) => {
    const positionInAnilistIndex = anilistIndex[id]?.["anime-list"];

    // Return Error if not found
    if (!positionInAnilistIndex || positionInAnilistIndex.length === 0) {
        return {
            success: false,
            status: 404,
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

// ================ Mapping function to Map multiple animes by anilist_id ================

const getBatchByAnilistIds = (ids) => {
    // Guard clause
    if (!Array.isArray(ids) || ids.length === 0) {
        return {
            success: false,
            status: 400,
            message: "Please provide an array of AniList IDs.",
        };
    }
    // Anime batch size limit
    if (ids.length > 10) {
        return {
            success: false,
            status: 400,
            message:
                "Maximum batch size is 10 IDs per request. You've exceed the limit.",
        };
    }

    const batch = ids.map((id) => {
        const result = getAnimeByAnilistId(id);

        return result.data ? result.data[0] : null;
    });

    const totalAnimefound = batch.filter(Boolean).length;

    return {
        success: true,
        totalAnimefound: totalAnimefound,
        data: batch,
    };
};

// Export both
export { getAnimeByAnilistId, getBatchByAnilistIds };
