import {
  Schema,
  model,
  type HydratedDocument,
  type InferSchemaType,
} from "mongoose";

const UserSchema = new Schema(
  {
    username: { type: String, required: true, trim: true },
    usernameLower: { type: String, required: true, lowercase: true, trim: true },
    email: { type: String, required: true, trim: true },
    emailLower: { type: String, required: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

// Enforce uniqueness on normalized username/email to avoid case collisions
UserSchema.index({ usernameLower: 1 }, { unique: true });
UserSchema.index({ emailLower: 1 }, { unique: true });

export type User = InferSchemaType<typeof UserSchema>;
export type UserDocument = HydratedDocument<User>;

export default model<User>("User", UserSchema);
