import { getAnimeByAnilistId } from "./mapping.service.js";

export const getAnimeIds = (req, res) => {
    const { id } = req.params;

    const result = getAnimeByAnilistId(id);

    if (!result.success) {
        return res.status(404).json(result);
    }

    return res.status(200).json(result);
};
