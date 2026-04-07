import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Container,
  Paper,
  Stack,
  Typography,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  Rating,
  CircularProgress,
  Button,
  useTheme,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ClearIcon from "@mui/icons-material/Clear";
import { useParams, Link as RouterLink, useLocation } from "react-router-dom";
import { useMutation, useQuery } from "@apollo/client";
import placeholderCover from "../assets/images/placeholder_cover.jpg";
import {
  GET_MOVIE,
  RATE_MOVIE,
  toUIMovie,
  type GetMovieQuery,
} from "../api/movies";
import { getCurrentUser, hasActiveSession } from "../lib/auth";
import LoginPrompt from "../components/LoginPrompt";

type Props = {
  posterMaxWidth?: number;
};

export default function Movie({ posterMaxWidth = 320 }: Props) {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const theme = useTheme();
  const authUser = getCurrentUser();
  const userId = authUser?.id ?? null;
  const [ratingError, setRatingError] = useState<string | null>(null);
  const [imgSrc, setImgSrc] = useState<string>(placeholderCover);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const authenticated = hasActiveSession();
  const {
    data,
    previousData,
    loading,
    error,
  } = useQuery<GetMovieQuery, { id: string; userId?: string | null }>(
    GET_MOVIE,
    {
      variables: { id: id ?? "", userId },
      skip: !id,
      returnPartialData: true,
      notifyOnNetworkStatusChange: true,
    }
  );

  const gqlMovie = data?.getMovie ?? previousData?.getMovie;
  const movie = useMemo(
    () => (gqlMovie ? toUIMovie(gqlMovie) : null),
    [gqlMovie]
  );

  useEffect(() => {
    setImgSrc(movie?.imgCover || placeholderCover);
  }, [movie?.imgCover]);

  useEffect(() => {
    setRatingError(null);
    setShowLoginPrompt(false);
  }, [movie?.id]);

  const genres = useMemo(
    () => movie?.genres?.filter((g) => g.trim().length > 0) ?? [],
    [movie?.genres]
  );

  const safeRating = useMemo(() => {
    const value = movie?.ratingAvg ?? 0;
    return Math.max(0, Math.min(5, value));
  }, [movie?.ratingAvg]);

  const userRating = movie?.userRating ?? null;

  const [submitRating, { loading: isRatingSubmitting }] = useMutation(
    RATE_MOVIE
  );

  const locationState = location.state as { fromPage?: number } | null;
  const backPage =
    typeof locationState?.fromPage === "number" && locationState.fromPage > 0
      ? locationState.fromPage
      : null;
  const backState = backPage ? { page: backPage } : undefined;

  const handleUserRatingChange = async (
    _event: unknown,
    value: number | null
  ) => {
    if (!authenticated || !userId) {
      setShowLoginPrompt(true);
      return;
    }

    if (!movie || !id) return;
    const nextRating = value ?? 0;
    if (
      typeof movie.userRating === "number" &&
      Math.abs(movie.userRating - nextRating) < 0.01
    ) {
      return;
    }
    setRatingError(null);
    try {
      await submitRating({
        variables: { movieId: String(movie.id), rating: nextRating },
        optimisticResponse: {
          rateMovie: {
            _id: movie.id,
            title: movie.title,
            year: movie.year,
            ratingAvg: movie.ratingAvg,
            imgCover: movie.imgCover ?? null,
            genres: movie.genres ?? null,
            description: movie.description ?? null,
            userRating: nextRating,
          },
        },
        update(cache, { data: mutationData }) {
          if (mutationData?.rateMovie) {
            cache.writeQuery<GetMovieQuery>({
              query: GET_MOVIE,
              variables: { id, userId },
              data: { getMovie: mutationData.rateMovie },
            });
          }
        },
      });
    } catch (err: any) {
      setRatingError(err?.message ?? "Unable to store user rating.");
    }
  };

  if ((loading && !movie) || (!id && !movie)) {
    return (
      <Container sx={{ py: 6 }}>
        <Stack spacing={2} alignItems="center">
          <CircularProgress />
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            Loading movie...
          </Typography>
          <Button
            component={RouterLink}
            to="/"
            state={backState}
            startIcon={<ArrowBackIosNewIcon />}
            size="small"
          >
            Go back to movies page
          </Button>
        </Stack>
      </Container>
    );
  }

  if (!movie) {
    return (
      <Container sx={{ py: 6 }}>
        <Paper elevation={1} sx={{ p: 3 }}>
          <Stack spacing={2}>
            <Typography variant="h5">Kunne ikke vise filmen</Typography>
            <Typography variant="body2" color="error">
              {id ? error?.message ?? "Unknown error." : "MovieID not found."}
            </Typography>
            <Button
              component={RouterLink}
              to="/"
              state={backState}
              startIcon={<ArrowBackIosNewIcon />}
              sx={{ alignSelf: "flex-start" }}
            >
              Go back to movies page
            </Button>
          </Stack>
        </Paper>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 6 }}>
      <Button
        component={RouterLink}
        to="/"
        state={backState}
        startIcon={<ClearIcon />}
        size="large"
        // variant="contained"
        sx={(theme) => ({
          mb: 2,
          px: 2,
          py: 0.75,
          fontSize: "1.1rem",
          fontWeight: 500,
          letterSpacing: 0.6,
          color: theme.palette.primary.contrastText,
        })}
      >
        Exit
      </Button>
      <Paper elevation={1} sx={{ p: { xs: 2, md: 3 } }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          alignItems="flex-start"
        >
          <Box
            sx={{
              width: { xs: "100%", md: posterMaxWidth },
              maxWidth: posterMaxWidth,
              borderRadius: 2,
              overflow: "hidden",
              border: (theme) => `1px solid ${theme.palette.divider}`,
              boxShadow: 1,
              alignSelf: { xs: "stretch", md: "flex-start" },
            }}
          >
            <Box
              component="img"
              src={imgSrc}
              alt={`${movie.title} cover`}
              loading="lazy"
              decoding="async"
              onError={() => {
                if (imgSrc !== placeholderCover) setImgSrc(placeholderCover);
              }}
              sx={{
                width: "100%",
                height: { xs: 420, md: 480 },
                objectFit: "cover",
                display: "block",
              }}
            />
          </Box>

          <Stack spacing={2} sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="h4"
              component="h1"
              sx={{ wordBreak: "break-word" }}
            >
              {movie.title}
            </Typography>

            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {genres.length > 0 ? (
                genres.map((g) => <Chip key={g} label={g} size="small" />)
              ) : (
                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                  No genres
                </Typography>
              )}
            </Stack>

            <Divider />

            <List dense disablePadding>
              <ListItem disableGutters>
                <ListItemText primary="Year" secondary={movie.year ?? "—"} />
              </ListItem>

              <ListItem disableGutters>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ width: "100%" }}
                >
                  <Typography variant="subtitle2">Rating</Typography>
                  <Rating
                    value={safeRating}
                    precision={0.1}
                    readOnly
                    size="small"
                  />
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    {safeRating.toFixed(1)} / 5
                  </Typography>
                </Stack>
              </ListItem>

              <ListItem disableGutters sx={{ alignItems: "flex-start" }}>
                <ListItemText
                  primary="Description"
                  secondary={movie.description || "—"}
                  primaryTypographyProps={{ variant: "subtitle2" }}
                  secondaryTypographyProps={{ variant: "body2" }}
                />
              </ListItem>
            </List>

            {showLoginPrompt ? (
              <LoginPrompt
                title="Login Required to Rate"
                message="Please sign in or create an account to rate this movie and save your rating."
              />
            ) : (
              <Box
                sx={{
                  mt: 3,
                  p: 2.5,
                  borderRadius: 2,
                  bgcolor:
                    theme.palette.mode === "dark"
                      ? alpha(theme.palette.primary.main, 0.15)
                      : alpha(theme.palette.primary.main, 0.1),
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                }}
              >
                <Typography variant="h6" sx={{ mb: 0.5 }}>
                  Give your rating
                </Typography>
                <Typography variant="body2" sx={{ mb: 1.5, opacity: 0.8 }}>
                  Share how much you liked the movie and help improve the
                  average rating.
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Rating
                    value={userRating ?? 0}
                    precision={0.5}
                    onChange={handleUserRatingChange}
                    disabled={isRatingSubmitting}
                    size="large"
                  />
                  {isRatingSubmitting && (
                    <Typography variant="body2" sx={{ opacity: 0.7 }}>
                      Saving your rating...
                    </Typography>
                  )}
                  {typeof userRating === "number" && userRating > 0 && (
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {userRating.toFixed(1)}/5
                    </Typography>
                  )}
                </Stack>
                {ratingError && (
                  <Typography
                    variant="caption"
                    color="error"
                    sx={{ mt: 1, display: "block" }}
                  >
                    {ratingError}
                  </Typography>
                )}
              </Box>
            )}
          </Stack>
        </Stack>
      </Paper>
    </Container>
  );
}
