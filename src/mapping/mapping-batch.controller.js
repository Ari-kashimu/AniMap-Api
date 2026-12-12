import { getBatchByAnilistIds } from "./mapping.service.js";

export const getBatch = (req, res) => {
    const { ids } = req.body;

    const result = getBatchByAnilistIds(ids);

    if (!result.success) {
        return res.status(400).json(result);
    }

    return res.status(200).json(result);
};
