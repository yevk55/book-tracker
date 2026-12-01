import mongoose from "mongoose";
import schema from "./schema";
const model = mongoose.model("ShelfModel", schema);
export default model;