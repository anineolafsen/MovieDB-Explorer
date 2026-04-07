import { Button } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";

type Props = {
  onClick: () => void;
  disabled?: boolean;
  accentColor: string;
  sx?: object;
};

export default function ClearFilterButton({
  onClick,
  disabled = false,
  accentColor,
  sx = {},
}: Props) {
  if (disabled) return null;

  return (
    <Button
      startIcon={<ClearIcon fontSize="small" />}
      size="small"
      variant="text"
      onClick={onClick}
      aria-label="Clear filter"
      sx={{
        mt: 1,
        color: accentColor,
        textTransform: "none",
        fontSize: "0.875rem",
        fontWeight: 500,
        minWidth: "auto",
        px: 1,
        "&:hover": {
          backgroundColor: `${accentColor}15`,
        },
        ...sx,
      }}
    >
      Clear
    </Button>
  );
}
