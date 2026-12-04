"use client";

import { create } from "zustand";
import type { User } from "../account/AccountContext";
import type { CachedBook } from "../books/client";

export type Review = {
  _id: string;
  user: string | User;
  book: string | CachedBook;
  rating: number;
  text?: string;
  createdAt?: string;
  updatedAt?: string;
  editing?: boolean;
};

type ReviewsStore = {
  reviews: Review[];
  addReview: (review: Review) => void;
  deleteReview: (reviewId: string) => void;
  updateReview: (review: Review) => void;
  editReview: (reviewId: string) => void;
  setReviews: (reviews: Review[]) => void;
};

export const useReviewsStore = create<ReviewsStore>((set) => ({
  reviews: [],
  addReview: (review) =>
    set((state) => ({
      reviews: [...state.reviews, review],
    })),
  deleteReview: (reviewId) =>
    set((state) => ({
      reviews: state.reviews.filter((r) => r._id !== reviewId),
    })),
  updateReview: (review) =>
    set((state) => ({
      reviews: state.reviews.map((r) => (r._id === review._id ? review : r)),
    })),
  editReview: (reviewId) =>
    set((state) => ({
      reviews: state.reviews.map((r) =>
        r._id === reviewId ? { ...r, editing: true } : r,
      ),
    })),
  setReviews: (reviews) => set({ reviews }),
}));
