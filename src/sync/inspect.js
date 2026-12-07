import fs from "node:fs";
import path from "node:path";

// 1. Locate the JSON file
const filePath = path.resolve(process.cwd(), "data/anime-list-mini.json");

// 2. Read the file
const rawData = fs.readFileSync(filePath, "utf-8");

// 3. Convert JSON string into JavaScript data
const animeData = JSON.parse(rawData);

// 8. Count records containing IDs
const countWithIds = (keys) => {
    return animeData.filter((anime) =>
        keys.some(
            (key) =>
                anime[key] !== null &&
                anime[key] !== undefined &&
                anime[key] !== "",
        ),
    ).length;
};

//  count enteries with both anilist and tmdb
const count = animeData.filter(
    (anime) => anime.anilist_id && anime.themoviedb_id,
).length;

// 9. Print the results
console.log("\n========== DATASET INSPECTION ==========\n");

console.log("Total records:", animeData.length);

console.log("Records with AniList IDs:", countWithIds(["themoviedb_id"]));

console.log("Records with TMDB IDs:", countWithIds(["anilist_id"]));

console.log("Records with MAL IDs:", countWithIds(["mal_id"]));

console.log("Records with Both Anilist IDs and Tmdb IDs:", count);

console.log("\n========== INSPECTION COMPLETE ==========\n");
