import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    _id: String,
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false },
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    bio: String,
    role: { type: String, enum: ["READER", "AUTHOR", "ADMIN"], default: "READER" },
  },
  { collection: "users", timestamps: true, discriminatorKey: "role" }   
);
export default userSchema;

export const readerSchema = new mongoose.Schema(
    {
        favoriteGenre: String,
        readingGoal: Number
    }
);

export const authorSchema = new mongoose.Schema(
    {
        penName: String,
        website: String,
        verified: Boolean
    }
);

export const adminSchema  = new mongoose.Schema(
    {
        adminSince: Date,
        permissions: [String]
    }
);