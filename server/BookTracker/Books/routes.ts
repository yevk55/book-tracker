import BooksDao from "./dao";
import ShelvesDao from "../Shelves/dao";

export default function BookRoutes(app) {
  const dao = BooksDao();
  const shelvesDao = ShelvesDao();

  const findBookById = async (req, res) => {
    const book = await dao.findBookById(req.params.bookId);
    res.json(book);
  };

  const saveBook = async (req, res) => {
    const { bookId } = req.params;
    const book = { ...req.body, _id: bookId };
    // Only the claim route may set who wrote a book.
    delete book.claimedBy;
    const status = await dao.saveBook(book);
    res.send(status);
  };

  const claimBook = async (req, res) => {
    const { bookId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    if (currentUser.role !== "AUTHOR") {
      res.status(403).json({ message: "Only authors can claim books" });
      return;
    }
    const book = await dao.findBookById(bookId);
    if (!book) {
      res.sendStatus(404);
      return;
    }
    if (book.claimedBy && book.claimedBy !== currentUser._id) {
      res.status(400).json({ message: "Another author already claimed this book" });
      return;
    }
    const status = await dao.claimBook(bookId, currentUser._id);
    res.send(status);
  };

  const findBooksClaimedBy = async (req, res) => {
    let { uid } = req.params;
    if (uid === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      uid = currentUser._id;
    }
    const books = await dao.findBooksClaimedBy(uid);
    res.json(books);
  };

  const shelveBook = async (req, res) => {
    let { uid, bookId } = req.params;
    if (uid === "current") {
      uid = req.session["currentUser"]._id;
    }
    const status = await shelvesDao.shelveBook(uid, bookId, req.body.status);
    res.send(status);
  };

  const updateShelfStatus = async (req, res) => {
    let { uid, bookId } = req.params;
    if (uid === "current") {
      uid = req.session["currentUser"]._id;
    }
    const status = await shelvesDao.updateShelfStatus(uid, bookId, req.body.status);
    res.send(status);
  };

  const unshelveBook = async (req, res) => {
    let { uid, bookId } = req.params;
    if (uid === "current") {
      uid = req.session["currentUser"]._id;
    }
    const status = await shelvesDao.unshelveBook(uid, bookId);
    res.send(status);
  };

  const findBooksForUser = async (req, res) => {
    let { uid } = req.params;
    if (uid === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      uid = currentUser._id;
    }
    const books = await shelvesDao.findBooksForUser(uid, req.query.status);
    res.json(books);
  };

  const findUsersForBook = async (req, res) => {
    const { bookId } = req.params;
    const users = await shelvesDao.findUsersForBook(bookId);
    res.json(users);
  };

  app.get("/api/books/:bookId", findBookById);
  app.put("/api/books/:bookId", saveBook);
  app.put("/api/books/:bookId/claim", claimBook);
  app.get("/api/users/:uid/claimed-books", findBooksClaimedBy);
  app.get("/api/users/:uid/books", findBooksForUser);
  app.post("/api/users/:uid/books/:bookId", shelveBook);
  app.put("/api/users/:uid/books/:bookId", updateShelfStatus);
  app.delete("/api/users/:uid/books/:bookId", unshelveBook);
  app.get("/api/books/:bookId/users", findUsersForBook);
}
