import { FaPencilAlt, FaTrash } from "react-icons/fa";
import { useReviewsStore } from "../../store/reviewsStore";

export default function ReviewControlButtons({
  reviewId,
  onRemoveReview,
}: {
  reviewId: string;
  onRemoveReview: (reviewId: string) => void;
}) {
  const editReview = useReviewsStore((state) => state.editReview);
  return (
    <div className="flex items-center gap-3">
      <FaPencilAlt
        className="wd-review-edit-btn cursor-pointer text-emerald-800"
        onClick={() => editReview(reviewId)}
        title="Edit review"
      />
      <FaTrash
        className="wd-review-delete-btn cursor-pointer text-red-600"
        onClick={() => onRemoveReview(reviewId)}
        title="Delete review"
      />
    </div>
  );
}
