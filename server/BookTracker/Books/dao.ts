import model from "./model";

export default function BooksDao() {
  function findBookById(bookId) {
    return model.findById(bookId);
  }
  async function saveBook(book) {
    const existing = await findBookById(book._id);
    if (existing) {
      return model.updateOne({ _id: book._id }, { $set: book });
    }
    return model.create(book);
  }
  function claimBook(bookId, userId) {
    return model.updateOne({ _id: bookId }, { $set: { claimedBy: userId } });
  }
  function findBooksClaimedBy(userId) {
    return model.find({ claimedBy: userId });
  }
  // Frees every book this author claimed.
  function unclaimBooksForUser(userId) {
    return model.updateMany({ claimedBy: userId }, { $unset: { claimedBy: "" } });
  }
  return {
    findBookById, saveBook,
    claimBook, findBooksClaimedBy, unclaimBooksForUser,
  };
}
