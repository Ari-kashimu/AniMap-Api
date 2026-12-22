# AniMap API

Anime ID Mapping Across Multiple Platforms

It uses the anime mapping dataset provided by [Fribb/anime-lists](https://github.com/Fribb/anime-lists) to retrieve corresponding IDs from platforms such as AniList, MyAnimeList, AniDB, TheMovieDB, and other supported services.

The goal is simple: provide developers with a straightforward way to retrieve cross-platform anime IDs without having to download, maintain, or manually search through large mapping datasets themselves.

## ⚙️ How It Works

AniMap relies on two important files from [Fribb/anime-lists](https://github.com/Fribb/anime-lists):

### Anime Dataset

anime-list-mini.json

This file contains anime records and their associated platform IDs.

A single anime record can contain information such as:

- AniList ID
- MyAnimeList ID
- AniDB ID
- TheMovieDB ID
- TheTVDB ID
- Other available platform identifiers

### AniList Index

indices/anilist_index.json

Instead of searching through thousands of anime records every time an API request is made, AniMap uses Fribb's pre-generated AniList index.

The index maps an AniList ID to the position of its corresponding record in the anime dataset.

This allows AniMap to locate records directly without iterating through the entire dataset.

### Automatic Data Synchronization

AniMap does not maintain its own independent anime mapping database.
Instead, it depends on the original data maintained by Fribb/anime-lists.

To keep the local data up to date, AniMap uses GitHub Actions to automatically synchronize its mapping files.

Runs automatically every 3 days.

### 🔌 API Usage

#### Base URL

```bash
    BASE URL https://ani-map-api.vercel.app/
```

#### Health Check

```bash
    https://ani-map-api.vercel.app/api/v1/health
```

#### Get Anime Mappings

```bash
    /api/v1/mapping/anilist/:id
```

| Parameter | Type     | Description                                |
| :-------- | :------- | :----------------------------------------- |
| `id`      | `string` | **Required**. Anilist Id of Anime to fetch |

#### Example: Map Naruto

```bash
    https://ani-map-api.vercel.app/api/v1/mapping/anilist/20
```

#### Get Multiple Mappings

```bash
    POST /api/v1/mapping/anilist/batch
```

| Parameter | Type                   | Description                                          |
| :-------- | :--------------------- | :--------------------------------------------------- |
| `ids`     | `(number \| string)[]` | **Required**. Array of AniList anime IDs to look up. |

Max limit of the batch lookup is 20 anilist ids.

#### Example: Map Multiple Animes (js)

```javascript
fetch("https://ani-map-api.vercel.app/api/v1/mapping/anilist/batch", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({
        ids: [20, 21, 123],
    }),
})
    .then(async (res) => {
        console.log("HTTP Status:", res.status);
        console.log("Response:", await res.json());
    })
    .catch(console.error);
```

### 📁 Data Source & Credits

AniMap would not be possible without the work of the original data contributors.
The mapping dataset and pre-generated indices are provided by:

[Fribb — Anime Mapping Project](https://github.com/Fribb/anime-lists)

Fribb's project collects and maintains mappings between multiple anime platforms. AniMap uses this existing work rather than attempting to recreate or independently maintain those mappings.

All credit for the original mapping dataset belongs to its respective contributors.

Please visit the original repository to learn more about its data sources, generation process, and contributions.

#### Built with ❤️ for the anime community.
