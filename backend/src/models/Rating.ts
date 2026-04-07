import { Schema, model, Types } from "mongoose";

interface IRating {
  userId: string;
  movie: Types.ObjectId;
  rating: number;
}

const RatingSchema = new Schema<IRating>(
  {
    userId: { type: String, required: true, index: true },
    movie: { type: Schema.Types.ObjectId, ref: "Movie", required: true, index: true },
    rating: { type: Number, required: true, min: 0, max: 5 },
  },
  { timestamps: true }
);

// Prevent duplicate ratings per user/movie pair
RatingSchema.index({ userId: 1, movie: 1 }, { unique: true });

export default model<IRating>("Rating", RatingSchema);
