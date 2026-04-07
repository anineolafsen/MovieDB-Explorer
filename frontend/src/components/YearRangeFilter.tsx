import {
  Box,
  Typography,
  Slider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stack,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useEffect, useState } from "react";
import ClearFilterButton from "./ClearFilterButton";

// Year range filter with slider control
type Props = {
  minYear: number;
  maxYear: number;
  yearRange: [number, number];
  accent: string;
  accentSoft: string;
  sliderThumbShadow: string;
  textPrimary: string;
  mode: "light" | "dark";
  defaultExpanded: boolean;
  onYearRangeChange: (range: [number, number]) => void;
};

export default function YearRangeFilter({
  minYear,
  maxYear,
  yearRange,
  accent,
  accentSoft,
  sliderThumbShadow,
  textPrimary,
  mode,
  defaultExpanded,
  onYearRangeChange,
}: Props) {
  // Local state for smooth slider interaction
  const [sliderRange, setSliderRange] = useState<[number, number]>(yearRange);

  // Sync with parent changes
  useEffect(() => {
    setSliderRange(yearRange);
  }, [yearRange]);

  return (
    <Accordion defaultExpanded={defaultExpanded}>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon sx={{ color: accentSoft }} />}
      >
        <Typography sx={{ fontWeight: "bold", fontSize: "15px" }}>
          Year{" "}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Box sx={{ px: 1.5, pt: 1, pb: 1 }}>
          {/* Year labels above slider to prevent overlap */}
          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
            <Typography
              sx={{
                color: textPrimary,
                fontWeight: "bold",
                fontSize: 14,
              }}
            >
              {sliderRange[0]}
            </Typography>
            <Typography
              sx={{
                color: textPrimary,
                fontWeight: "bold",
                fontSize: 14,
              }}
            >
              {sliderRange[1]}
            </Typography>
          </Stack>
          {/* Slider spans full width */}
          <Slider
            value={sliderRange}
            onChange={(_, v) => setSliderRange(v as [number, number])}
            onChangeCommitted={(_, v) =>
              onYearRangeChange(v as [number, number])
            }
            min={minYear}
            max={maxYear}
            step={1}
            valueLabelDisplay="off"
            sx={{
              color: accent,
              "& .MuiSlider-rail": {
                opacity: mode === "dark" ? 0.3 : 0.2,
              },
              "& .MuiSlider-thumb": {
                boxShadow: sliderThumbShadow,
              },
            }}
          />
          <ClearFilterButton
            onClick={() => onYearRangeChange([minYear, maxYear])}
            disabled={yearRange[0] === minYear && yearRange[1] === maxYear}
            accentColor={accent}
          />
        </Box>
      </AccordionDetails>
    </Accordion>
  );
}
