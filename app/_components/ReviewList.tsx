import { useMemo } from "react";
import { Course } from "../types";
import CourseReview from "./CourseReview";

interface Props {
  course: Course;
}

function ReviewList({ course }: Props) {
  const reviewsList = useMemo(() => {
    if (course.reviews.length === 0) return <li>No reviews yet.</li>;
    return course.reviews.map((review) => (
      <li key={review.id}>
        <CourseReview review={review} />
      </li>
    ));
  }, [course]);

  return (
    <div className="flex flex-1 flex-col gap-4 overflow-auto">
      <header className="flex flex-col gap-2 p-2">
        <h2 className="text-lg">Reviews</h2>
      </header>
      <ul className="flex flex-1 flex-col gap-6 overflow-auto pr-2 pb-2">
        {reviewsList}
      </ul>
    </div>
  );
}

export default ReviewList;
