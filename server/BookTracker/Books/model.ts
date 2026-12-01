import mongoose from "mongoose";
import schema from "./schema";
const model = mongoose.model("BookModel", schema);
export default model;