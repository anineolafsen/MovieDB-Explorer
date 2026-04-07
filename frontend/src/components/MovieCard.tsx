import { useState } from "react";
import { Box, Typography, Rating } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import placeholderCover from "../assets/images/placeholder_cover.jpg";

type MovieCardProps = {
  id: string | number;
  title: string;
  imgCover?: string;
  year: number;
  ratingAvg: number; // 0–5
  width?: number | string;
  originPage?: number;
};

export default function MovieCard({
  id,
  title,
  imgCover,
  year,
  ratingAvg,
  width = 280,
  originPage,
}: MovieCardProps) {
  const [src, setSrc] = useState(imgCover || placeholderCover);

  const handleClick = () => {
    try {
      const payload = {
        page: typeof originPage === "number" && originPage > 0 ? originPage : null,
        scrollY: typeof window !== "undefined" ? window.scrollY : null,
      };
      sessionStorage.setItem("landingReturn", JSON.stringify(payload));
    } catch (_err) {
      // Ignore storage errors; navigation still works.
    }
  };

  const linkState =
    typeof originPage === "number" && originPage > 0
      ? { fromPage: originPage }
      : undefined;

  return (
    <Box
      component={RouterLink}
      to={`/movie/${id}`}
      state={linkState}
      onClick={handleClick}
      key={id}
      sx={{
        position: "relative",
        width,
        borderRadius: 3,
        overflow: "hidden",
        boxShadow: 3,
        cursor: "pointer",
        textDecoration: "none",
        color: "inherit",
        display: "flex",
        flexDirection: "column",
        "&:hover .overlay, &:focus-visible .overlay": { opacity: 1 },
        "&:hover img, &:focus-visible img": { transform: "scale(1.03)" },
        "&:focus-visible": {
          outline: "2px solid",
          outlineColor: "primary.main",
          outlineOffset: 2,
        },
      }}
    >
      {/* Image */}
      <img
        src={src}
        alt={`${title} cover`}
        onError={() => setSrc(placeholderCover)}
        style={{
          width: "100%",
          height: "auto",
          aspectRatio: "2/3",
          objectFit: "cover",
          display: "block",
          transition: "transform 240ms ease",
        }}
      />

      {/* Overlay is hidden until selected */}
      <Box
        className="overlay"
        sx={{
          position: "absolute",
          inset: 0,
          bgcolor: "rgba(0,0,0,0.6)",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          alignItems: "flex-start",
          gap: 0.5,
          p: 2,
          opacity: 0,
          transition: "opacity 200ms ease",
        }}
      >
        <Typography variant="h6" sx={{ lineHeight: 1.2, textAlign: "left" }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.9, textAlign: "left" }}>
          {year}
        </Typography>
        <Box sx={{ mt: 0.5, display: "flex", alignItems: "center", gap: 1 }}>
          <Rating value={ratingAvg} precision={0.1} readOnly size="small" />
          <Typography variant="body2">{ratingAvg.toFixed(1)}</Typography>
        </Box>
      </Box>
    </Box>
  );
}
