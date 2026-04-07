import fs from "node:fs/promises";
import path from "node:path";
import slugifyOrig from "slugify";
import sharp from "sharp";

const TMDB_TOKEN = process.env.TMDB_ACCESS_TOKEN!;
if (!TMDB_TOKEN) throw new Error("TMDB_ACCESS_TOKEN mangler");
const MODE = (process.env.MODE || "cdn").toLowerCase(); // MODE can be set to "cdn" or "local"
const OUT = process.env.OUT || path.join(process.cwd(), "seed", "movies-2.json");
const LIMIT = Number(process.env.LIMIT || 300);
const ASSET_BASE_URL = process.env.ASSET_BASE_URL || "http://localhost:3001";
const IMAGES_DIR = path.join(process.cwd(), "public", "images"); // imgfiles saved to "backend/public/images"

const LANG = process.env.TMDB_LANG || "en-US";
const REGION = process.env.TMDB_REGION || ""; // optional, set to "NO" or "US"
const POSTER_SIZE = process.env.TMDB_POSTER_SIZE || "w780"; // use >= target width to avoid upscaling
const TARGET_POSTER_WIDTH = Number(process.env.TARGET_POSTER_WIDTH || 700);
const REQUIRE_POSTER = (process.env.REQUIRE_POSTER || "false").toLowerCase() === "true"; // skip items with no poster when true
const DEBUG = (process.env.DEBUG || "false").toLowerCase() === "true";

const MAX_PAGES = Number(process.env.MAX_PAGES || 50);

// Language filter: require original_language of movies. Empty string disables filter.
const REQUIRED_ORIGINAL_LANG = (process.env.REQUIRED_ORIGINAL_LANG || "en").toLowerCase();

// Per Genre limits
const HORROR_LIMIT = Number(process.env.HORROR_LIMIT || 20);
const ANIMATION_LIMIT = Number(process.env.ANIMATION_LIMIT || 20);

// Blocking list for unwanted content. Basic keywords. Case-insensitive.
const EXCLUDE_PATTERNS: RegExp[] = [
  /seduc/i,
  /sexual/i,
  /erotic/i,
  /affair/i,
  /sex/i,
];

// Slugify is used to detect duplicate titles
const slugify = (s: string) =>
  slugifyOrig(s, { lower: true, strict: true, trim: true });

const TMDB = {
  genres: () => `https://api.themoviedb.org/3/genre/movie/list?language=${encodeURIComponent(LANG)}`,
  popular: (page: number) => {
    const base = `https://api.themoviedb.org/3/movie/popular?language=${encodeURIComponent(LANG)}&page=${page}`;
    return REGION ? `${base}&region=${encodeURIComponent(REGION)}` : base;
  },
  posterUrl: (posterPath: string, size: string = POSTER_SIZE) => `https://image.tmdb.org/t/p/${size}${posterPath}`,
};

async function api(url: string, retries = 3, delayMs = 500): Promise<any> {
  for (let attempt = 0; attempt < retries; attempt++) {
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${TMDB_TOKEN}`, accept: "application/json" },
    });
    if (res.ok) return res.json();
    if (attempt === retries - 1) throw new Error(`TMDB ${res.status}: ${url}`);
    await new Promise(r => setTimeout(r, delayMs * Math.pow(2, attempt)));
  }
  // API Requests are correct, but resource is unreachable 
  throw new Error(`TMDB request failed: ${url}`);
}

// Resize images and convert to WebP (image format with superior compression)
// WebP gives smaller file sizes and faster loading time for websites
async function downloadToWebp(url: string, outFile: string, targetWidth: number = TARGET_POSTER_WIDTH) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Img ${res.status}: ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.mkdir(path.dirname(outFile), { recursive: true });
  await sharp(buf)
    .resize({ width: targetWidth, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(outFile);
}

// Normalize titles to detect duplicates
function normalizeTitle(s: string): string {
  return slugify(s).toLowerCase();
}

function isUnwantedContent(title: string, overview: string, adultFlag: boolean): boolean {
  if (adultFlag) return true; // TMDB's explicit adult flag
  const hay = `${title}\n${overview}`;
  return EXCLUDE_PATTERNS.some((re) => re.test(hay));
}

async function run() {
  // 1) Fetch Genres folder
  const genreJson = await api(TMDB.genres());
  const genreMap = new Map<number, string>();
  for (const g of genreJson.genres || []) genreMap.set(g.id, g.name);

  // 2) Fetch Popular movies until LIMIT is reached
  const out: any[] = [];
  const seenIds = new Set<number>();
  const seenTitles = new Set<string>();
  let skippedDup = 0;
  let skippedUnwanted = 0;
  let skippedNoPoster = 0;
  let skippedNoYear = 0;
  let skippedNoTitle = 0;
  let skippedLang = 0;
  let skippedHorrorCap = 0;
  let skippedAnimationCap = 0;
  let horrorCount = 0;
  let animationCount = 0;
  let page = 1;
  while (out.length < LIMIT && page <= MAX_PAGES) {
    let data: any;
    try {
      data = await api(TMDB.popular(page), 5, 800);
    } catch (err: any) {
      if (DEBUG) console.warn(`[skip page ${page}] ${err?.message || err}`);
      page++;
      continue;
    }
    for (const m of data.results || []) {
      if (out.length >= LIMIT) break;
      const tmdbId: number = m.id;
      if (seenIds.has(tmdbId)) { skippedDup++; continue; }

      const title: string = m.title || m.original_title;
      if (!title) { skippedNoTitle++; continue; }
      const titleNorm = normalizeTitle(title);
      if (seenTitles.has(titleNorm)) { skippedDup++; continue; }

      const rel = (m.release_date || "").slice(0, 4);
      const year = /^\d{4}$/.test(rel) ? Number(rel) : null;
      if (!year) { skippedNoYear++; continue; }

      // Only pick movies with original_language english
      const originalLanguage = (m.original_language || "").toLowerCase();
      if (REQUIRED_ORIGINAL_LANG && originalLanguage !== REQUIRED_ORIGINAL_LANG) {
        skippedLang++;
        continue;
      }

      const description: string = m.overview || "";

      // unwanted content filter
      if (isUnwantedContent(title, description, Boolean(m.adult))) {
        skippedUnwanted++;
        if (DEBUG) console.log(`[skip unwanted] ${title}`);
        continue;
      }

      const genres: string[] = (m.genre_ids || [])
        .map((id: number) => genreMap.get(id))
        .filter(Boolean) as string[];

      // Cap per Genre limit (Horror, Animation)
      const genreSet = new Set(genres.map((g) => g.toLowerCase()));
      const isHorror = genreSet.has("horror");
      const isAnimation = genreSet.has("animation");

      if (isHorror && horrorCount >= HORROR_LIMIT) {
        skippedHorrorCap++;
        if (DEBUG) console.log(`[cap horror] ${title}`);
        continue;
      }
      if (isAnimation && animationCount >= ANIMATION_LIMIT) {
        skippedAnimationCap++;
        if (DEBUG) console.log(`[cap animation] ${title}`);
        continue;
      }

      // Build imgCover
      let imgCover: string | undefined;
      if (m.poster_path) {
        if (MODE === "cdn") {
          imgCover = TMDB.posterUrl(m.poster_path, POSTER_SIZE); // CDN, size-aware
        } else {
          const file = `${slugify(title)}.webp`;
          const localPath = path.join(IMAGES_DIR, file);
          const src = TMDB.posterUrl(m.poster_path, POSTER_SIZE); // ensure source >= target width
          await downloadToWebp(src, localPath, TARGET_POSTER_WIDTH);
          imgCover = `${ASSET_BASE_URL}/images/${file}`; // local URL
        }
      } else if (REQUIRE_POSTER) {
        skippedNoPoster++;
        if (DEBUG) console.log(`[skip no poster] ${title}`);
        continue;
      } else {
        imgCover = `${ASSET_BASE_URL}/images/placeholder.webp`;
      }

      out.push({
        title,
        year,
        genres,
        description,
        imgCover,
      });

      if (isHorror) horrorCount++;
      if (isAnimation) animationCount++;

      seenIds.add(tmdbId);
      seenTitles.add(titleNorm);
    }
    if (!data.results || data.results.length === 0) break;
    page += 1;
    if (DEBUG && out.length % 50 === 0) {
      console.log(`Progress: ${out.length}/${LIMIT} movies collected (page ${page - 1})`);
    }
  }

  if (out.length < LIMIT && DEBUG) {
    console.warn(`Warning: only collected ${out.length}/${LIMIT} movies before hitting MAX_PAGES=${MAX_PAGES}. Consider raising MAX_PAGES or relaxing filters/caps.`);
  }

  // 3) Write to JSON
  await fs.mkdir(path.dirname(OUT), { recursive: true });
  await fs.writeFile(OUT, JSON.stringify(out, null, 2), "utf-8");
  console.log(`✔ Wrote ${out.length} movies to ${OUT} (MODE=${MODE})`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
