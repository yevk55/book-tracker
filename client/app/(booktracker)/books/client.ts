import axios from "axios";
const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const BOOKS_API = `${HTTP_SERVER}/api/books`;
const USERS_API = `${HTTP_SERVER}/api/users`;
const REVIEWS_API = `${HTTP_SERVER}/api/reviews`;

export type CachedBook = {
  _id: string;
  title: string;
  authors?: string[];
  thumbnail?: string;
  claimedBy?: string;
};
export type ShelfStatus = "WANT_TO_READ" | "READING" | "READ";

// books
export const findBookById = async (bookId: string) => {
  const response = await axios.get(`${BOOKS_API}/${bookId}`);
  return response.data;
};
export const saveBook = async (book: CachedBook) => {
  const response = await axios.put(`${BOOKS_API}/${book._id}`, book);
  return response.data;
};
export const claimBook = async (bookId: string) => {
  const response = await axiosWithCredentials.put(
    `${BOOKS_API}/${bookId}/claim`,
  );
  return response.data;
};
export const findBooksClaimedBy = async (uid: string) => {
  const response = await axiosWithCredentials.get(`${USERS_API}/${uid}/claimed-books`);
  return response.data;
};

// reviews
export const findReviewsForBook = async (bookId: string) => {
  const response = await axios.get(`${BOOKS_API}/${bookId}/reviews`);
  return response.data;
};
export const createReviewForBook = async (
  bookId: string,
  review: { rating: number; text?: string },
) => {
  const response = await axiosWithCredentials.post(
    `${BOOKS_API}/${bookId}/reviews`,
    review,
  );
  return response.data;
};
export const findReviewsForUser = async (uid: string) => {
  const response = await axios.get(`${USERS_API}/${uid}/reviews`);
  return response.data;
};
export const updateReview = async (review: {
  _id: string;
  rating?: number;
  text?: string;
}) => {
  const response = await axiosWithCredentials.put(`${REVIEWS_API}/${review._id}`, review);
  return response.data;
};
export const deleteReview = async (reviewId: string) => {
  const response = await axiosWithCredentials.delete(`${REVIEWS_API}/${reviewId}`);
  return response.data;
};
export const findLatestReviews = async (limit: number) => {
  const response = await axios.get(`${REVIEWS_API}?latest=${limit}`);
  return response.data;
};

// shelves
export const findBooksForUser = async (uid: string) => {
  const response = await axiosWithCredentials.get(`${USERS_API}/${uid}/books`);
  return response.data;
};
export const findBooksForUserByStatus = async (uid: string, status: ShelfStatus) => {
  const response = await axiosWithCredentials.get(
    `${USERS_API}/${uid}/books?status=${status}`,
  );
  return response.data;
};
export const shelveBook = async (bookId: string, status: ShelfStatus) => {
  const response = await axiosWithCredentials.post(
    `${USERS_API}/current/books/${bookId}`,
    { status },
  );
  return response.data;
};
export const updateShelfStatus = async (bookId: string, status: ShelfStatus) => {
  const response = await axiosWithCredentials.put(
    `${USERS_API}/current/books/${bookId}`,
    { status },
  );
  return response.data;
};
export const unshelveBook = async (bookId: string) => {
  const response = await axiosWithCredentials.delete(
    `${USERS_API}/current/books/${bookId}`,
  );
  return response.data;
};
export const findUsersForBook = async (bookId: string) => {
  const response = await axios.get(`${BOOKS_API}/${bookId}/users`);
  return response.data;
};
