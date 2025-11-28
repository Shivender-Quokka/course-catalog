import { Review } from "../types";

interface Props {
  review: Review;
}

function CourseReview({ review }: Props) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border p-4 shadow-md">
      <h3 className="text-sm underline">@{review.author}</h3>
      <p className="text-md bg-green-50 p-2 rounded-md">{review.text}</p>
    </div>
  );
}

export default CourseReview;
