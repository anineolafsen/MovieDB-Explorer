import {
  Typography,
  Stack,
  Rating,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useEffect, useState } from "react";
import ClearFilterButton from "./ClearFilterButton";

// Minimum rating filter with star selector
type Props = {
  minRatingValue: number;
  accent: string;
  accentSoft: string;
  mutedText: string;
  defaultExpanded: boolean;
  onMinRatingChange: (rating: number) => void;
};

export default function RatingFilter({
  minRatingValue,
  accent,
  accentSoft,
  mutedText,
  defaultExpanded,
  onMinRatingChange,
}: Props) {
  // Local state for smooth interaction
  const [minRating, setMinRating] = useState<number>(minRatingValue);

  // Sync with parent changes
  useEffect(() => {
    setMinRating(minRatingValue);
  }, [minRatingValue]);

  return (
    <Accordion defaultExpanded={defaultExpanded}>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon sx={{ color: accentSoft }} />}
      >
        <Typography sx={{ fontWeight: "bold", fontSize: "15px" }}>
          Rating
        </Typography>
      </AccordionSummary>
      <AccordionDetails sx={{ mt: 0, pt: 0, fontSize: 14, color: mutedText }}>
        <Typography variant="body2" sx={{ color: mutedText }}>
          Show movies with at least:
        </Typography>
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 1 }}>
          <Rating
            value={minRating}
            precision={0.5}
            onChange={(_, v) => {
              const next = typeof v === "number" ? v : 0;
              setMinRating(next);
              onMinRatingChange(next);
            }}
            max={5}
          />
          <Typography variant="body2" sx={{ color: mutedText }}>
            {minRating.toFixed(1)}/5
          </Typography>
        </Stack>
        <ClearFilterButton
          onClick={() => {
            setMinRating(0);
            onMinRatingChange(0);
          }}
          disabled={minRating === 0}
          accentColor={accent}
        />
      </AccordionDetails>
    </Accordion>
  );
}
