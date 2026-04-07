export type Movie = {
  id: string | number;
  title: string;
  imgCover?: string;
  year: number;
  ratingAvg: number; // 0–5
  genres?: string[];
  description?: string;
  userRating?: number | null;
};
