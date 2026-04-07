import { Box, Stack, Typography, TextField, Button } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearFilterButton from "./ClearFilterButton";

// Search input with submit button
type Props = {
  searchValue: string;
  appliedSearch: string;
  isSearchPending: boolean;
  accent: string;
  inputBackground: string;
  inputBorder: string;
  inputBorderHover: string;
  placeholderColor: string;
  onSearchInputChange: (query: string) => void;
  onSearchApply: (query: string) => void;
};

export default function SearchFilter({
  searchValue,
  appliedSearch,
  isSearchPending,
  accent,
  inputBackground,
  inputBorder,
  inputBorderHover,
  placeholderColor,
  onSearchInputChange,
  onSearchApply,
}: Props) {
  return (
    <>
      <Stack
        direction="row"
        alignItems="center"
        spacing={1}
        sx={{ mb: 1, mt: 0.5, pb: 0.5 }}
      >
        <SearchIcon sx={{ color: accent }} />
        <Typography variant="h6">Search</Typography>
      </Stack>

      <Box
        component="form"
        onSubmit={(e) => {
          e.preventDefault();
          onSearchApply(searchValue.trim());
        }}
      >
        <Stack direction="row" spacing={1}>
          <TextField
            fullWidth
            size="small"
            placeholder="Type a movie..."
            value={searchValue}
            onChange={(e) => onSearchInputChange(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: inputBackground,
                borderRadius: 2,
                "& fieldset": { borderColor: inputBorder },
                "&:hover fieldset": { borderColor: inputBorderHover },
                "&.Mui-focused fieldset": { borderColor: accent },
              },
              "& input::placeholder": { color: placeholderColor },
              input: { py: 1.1 },
            }}
          />
          <Button
            type="submit"
            variant="contained"
            size="small"
            disableElevation
            aria-label="Search"
            disabled={
              isSearchPending || searchValue.trim() === appliedSearch.trim()
            }
            sx={{ minWidth: 40, px: 1, py: 0.5, borderRadius: 2 }}
          >
            <SearchIcon fontSize="small" />
          </Button>
        </Stack>
        <ClearFilterButton
          onClick={() => {
            onSearchInputChange("");
            onSearchApply("");
          }}
          disabled={appliedSearch.trim() === ""}
          accentColor={accent}
        />
      </Box>
    </>
  );
}
