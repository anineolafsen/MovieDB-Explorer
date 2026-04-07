import {
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useMemo } from "react";
import ClearFilterButton from "./ClearFilterButton";

// Genre selection with checkboxes
type Props = {
  genres: string[];
  selectedGenres: string[];
  accent: string;
  accentSoft: string;
  textPrimary: string;
  mutedText: string;
  defaultExpanded: boolean;
  onToggleGenre: (genre: string) => void;
  onClearGenres: () => void;
};

export default function GenreFilter({
  genres,
  selectedGenres,
  accent,
  accentSoft,
  textPrimary,
  mutedText,
  defaultExpanded,
  onToggleGenre,
  onClearGenres,
}: Props) {
  // Sort alphabetically for easier browsing
  const sortedGenres = useMemo(
    () => [...genres].sort((a, b) => a.localeCompare(b)),
    [genres]
  );

  return (
    <Accordion defaultExpanded={defaultExpanded}>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon sx={{ color: accentSoft }} />}
      >
        <Typography sx={{ fontWeight: "bold", fontSize: "15px" }}>
          Genres
        </Typography>
      </AccordionSummary>
      <AccordionDetails sx={{ pt: 0, color: mutedText }}>
        <FormGroup
          sx={{
            gap: 0,
            "& .MuiFormControlLabel-root": { my: 0, py: 0, minHeight: 28 },
          }}
        >
          {sortedGenres.map((g) => (
            <FormControlLabel
              key={g}
              control={
                <Checkbox
                  size="small"
                  checked={selectedGenres.includes(g)}
                  onChange={() => onToggleGenre(g)}
                  sx={{
                    color: accentSoft,
                    "&.Mui-checked": { color: accent },
                  }}
                />
              }
              label={<Typography sx={{ color: textPrimary }}>{g}</Typography>}
            />
          ))}
        </FormGroup>
        <ClearFilterButton
          onClick={onClearGenres}
          disabled={selectedGenres.length === 0}
          accentColor={accent}
        />
      </AccordionDetails>
    </Accordion>
  );
}
