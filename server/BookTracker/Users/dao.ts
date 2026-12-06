import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function UsersDao() {
  const createUser = (user) => {
    const newUser = { ...user, _id: uuidv4() };
    return model.create(newUser);
  };
  const findAllUsers = () => model.find();
  const findUserById = (userId) => model.findById(userId);
  const findUserByUsername = (username) => model.findOne({ username });
  const findUserByCredentials = (username, password) =>
    model.findOne({ username, password });
  const findUsersByRole = (role) => model.find({ role });
  const findUsersByPartialName = (partialName) => {
    const regex = new RegExp(partialName, "i");
    return model.find({
      $or: [
        { firstName: { $regex: regex } },
        { lastName: { $regex: regex } },
      ],
    });
  };

  const updateUser = (userId, user) => {
    const { role, ...updates } = user;
    const filter = role ? { _id: userId, role } : { _id: userId };
    return model.updateOne(filter, { $set: updates });
  };
  // role is the discriminator key, so Mongoose only lets it change with this option.
  const updateUserRole = (userId, role) =>
    model.updateOne({ _id: userId }, { $set: { role } }, { overwriteDiscriminatorKey: true });
  const deleteUser = (userId) => model.deleteOne({ _id: userId });
  return {
    createUser,
    findAllUsers,
    findUserById,
    findUserByUsername,
    findUserByCredentials,
    findUsersByRole,
    findUsersByPartialName,
    updateUser,
    updateUserRole,
    deleteUser,
  };
}
