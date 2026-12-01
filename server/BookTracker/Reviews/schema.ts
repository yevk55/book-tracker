import mongoose from "mongoose";
const reviewSchema = new mongoose.Schema(
  {
    _id: String,
    user: { type: String, ref: "UserModel", required: true },
    book: { type: String, ref: "BookModel", required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    text: String,
  },
  { collection: "reviews", timestamps: true }
);
export default reviewSchema;