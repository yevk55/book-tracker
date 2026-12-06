import model from "./model";

export default function ShelvesDao() {
  async function findBooksForUser(userId, status) {
    const filter = status ? { user: userId, status } : { user: userId };
    const shelves = await model.find(filter).populate("book");
    return shelves.map((shelf) => shelf.book);
  }
  function shelveBook(userId, bookId, status) {
    return model.create({
      user: userId,
      book: bookId,
      status,
      dateAdded: new Date(),
      _id: `${userId}-${bookId}`,
    });
  }
  function updateShelfStatus(user, book, status) {
    return model.updateOne({ user, book }, { $set: { status } });
  }
  function unshelveBook(user, book) {
    return model.deleteOne({ user, book });
  }
  function deleteShelvesForUser(userId) {
    return model.deleteMany({ user: userId });
  }
  return {
    deleteShelvesForUser,
    findBooksForUser,
    shelveBook, updateShelfStatus, unshelveBook,
  };
}
