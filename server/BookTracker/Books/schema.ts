import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
    {
        _id: String,
        title: { type: String, required: true },
        authors: [String],
        thumbnail: String,
        claimedBy: { type: String, ref: "UserModel"}
    },
    {collection: "books"}
);
export default bookSchema;

