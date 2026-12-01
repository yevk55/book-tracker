import mongoose from "mongoose";
const followSchema = new mongoose.Schema({
  _id: String,
  followee: { type: String, required: true, ref: "UserModel" },
  follower: { type: String, required: true, ref: "UserModel" },
  dateFollowed: Date,
},
{ collection: "follows" });
export default followSchema;