import { StarRating } from "@/components/ui/star-ratings";
import { useStore } from "@/store";
import Image from "next/image";
import { Course } from "../types";

interface Props {
  course: Course;
}

const CourseCard = ({ course }: Props) => {
  const { setSelectedCourse } = useStore();

  return (
    <article
      aria-labelledby={`course${course.id}__title"`}
      onClick={() => setSelectedCourse(course)}
      className="mb-4 flex flex-col gap-4 rounded-lg bg-gray-50 p-6 transition-all duration-500 hover:bg-gray-100 hover:shadow-md sm:flex-row sm:items-center"
    >
      <div className="mx-auto sm:mx-0">
        <Image
          src={course.image}
          alt={course.title}
          width={128}
          height={122}
          className="h-auto w-auto rounded-lg"
        />
      </div>
      <div className="flex flex-col gap-2">
        <button onClick={() => setSelectedCourse(course)}>
          <h3 className="text-left text-lg" id="course__title">
            {course.title}
          </h3>
        </button>
        <div className="text-sm">
          <span className="category">{course.category} | </span>
          <span className="level">{course.level}</span>
        </div>
        <p className="text-md">{course.description}</p>
        <div
          className="flex items-center gap-2 text-sm"
          aria-label={`Course rating ${course.rating} out of 5`}
        >
          <span>{course.rating}</span>
          <StarRating rating={course.rating} />

          <span aria-label={`${course.reviews.length} reviews`}>
            ({course.reviews.length})
          </span>
        </div>
        <p className="text-sm">Duration: {course.duration} hours</p>
      </div>
    </article>
  );
};

export default CourseCard;
