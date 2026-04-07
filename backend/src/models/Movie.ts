import { Schema, model } from 'mongoose';


// Mongoose model for movies stored in MongoDB
interface IMovie {
    title: string;
    year: number;
    imgCover?: string;
    genres: string[];
    ratingAvg: number;
    ratingCount: number;
    ratingSum: number;
    description?: string;
}

const MovieSchema = new Schema<IMovie>(
  {
    title: { type: String, required: true, index: true },
    year: { type: Number, required: true, index: true },
    imgCover: { type: String },
    genres: { type: [String], default: [] },
    ratingAvg: { type: Number, required: true, default: 0, index: true },
    ratingCount: { type: Number, required: true, default: 0 },
    ratingSum: { type: Number, required: true, default: 0 },
    description: { type: String },
  },
  { timestamps: true }
);

// Index to support descending year sorts without scanning
MovieSchema.index({ year: -1 });

// Create the model bound to the "movies" collection
export default model<IMovie>("Movie", MovieSchema);
