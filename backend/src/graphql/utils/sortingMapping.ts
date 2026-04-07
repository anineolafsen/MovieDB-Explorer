// Central mapping between GraphQL enum values and Mongo field names
// Keeping this separate makes it trivial to add new sort fields later
export const mappingForSorting = {
  TITLE: "title",
  YEAR: "year",
  RATING_AVG: "ratingAvg",
} as const;
