import axios from "axios";
const GOOGLE_BOOKS_API = "https://www.googleapis.com/books/v1/volumes";
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_BOOKS_API_KEY;

export type GoogleBook = {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    publisher?: string;
    publishedDate?: string;
    pageCount?: number;
    categories?: string[];
    imageLinks?: { thumbnail?: string; small?: string; medium?: string };
  };
};

export const searchBooks = async (query: string) => {
  const response = await axios.get(GOOGLE_BOOKS_API, {
    params: { q: query, key: API_KEY },
  });
  return response.data.items ?? [];
};

export const findBookById = async (bookId: string) => {
  const response = await axios.get(`${GOOGLE_BOOKS_API}/${bookId}`, {
    params: { key: API_KEY },
  });
  return response.data;
};
