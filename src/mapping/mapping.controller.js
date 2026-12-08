import { getAnimeByAnilistId } from "./mapping.service.js";

export const getAnimeIds = (req, res) => {
    const { id } = req.params;

    const animeIds = getAnimeByAnilistId(id);

    return res.json(animeIds);
};
