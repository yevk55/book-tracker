import mongoose from "mongoose";
import schema, { readerSchema, authorSchema, adminSchema } from "./schema";
const model = mongoose.model("UserModel", schema);
export const ReaderModel = model.discriminator("READER", readerSchema);
export const AuthorModel = model.discriminator("AUTHOR", authorSchema);
export const AdminModel = model.discriminator("ADMIN", adminSchema);
export default model;
