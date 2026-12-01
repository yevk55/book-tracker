import mongoose from "mongoose";
const shelvesSchema = new mongoose.Schema({
  _id: String,
  book: { type: String, required: true, ref: "BookModel" },
  user: { type: String, required: true, ref: "UserModel" },
  dateAdded: Date,
  status: {
    type: String,
    enum: ["WANT_TO_READ", "READING", "READ"],
    default: "WANT_TO_READ",
  },
},
{ collection: "shelves" });
export default shelvesSchema;