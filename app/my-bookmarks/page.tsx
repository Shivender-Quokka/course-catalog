"use client";

import { useStore } from "@/store";
import { useMemo } from "react";
import CourseCard from "../_components/CourseCard";
import CourseDetailsDialog from "../_components/dialogs/CourseDetailsDialog";

function MyBookmarks() {
  const { setSelectedCourse, bookmarkedCourses } = useStore();

  const bookmarksList = useMemo(() => {
    if (bookmarkedCourses.length === 0)
      return <li className="my-auto text-center">No courses bookmarked</li>;
    else
      return bookmarkedCourses.map((course, idx) => (
        <li
          key={course.id}
          onClick={() => setSelectedCourse(bookmarkedCourses[idx])}
        >
          <CourseCard course={course} />
        </li>
      ));
  }, [bookmarkedCourses, setSelectedCourse]);

  return (
    <>
      <main className="mx-auto w-full max-w-7xl flex-1 overflow-hidden p-4">
        <div className="flex h-full flex-col gap-4 overflow-auto">
          <header className="flex flex-col gap-2 p-2">
            <h2 className="text-lg">My Bookmarks</h2>
          </header>
          <ul className="flex flex-1 flex-col gap-6 overflow-auto pr-2">
            {bookmarksList}
          </ul>
        </div>
      </main>

      <CourseDetailsDialog />
    </>
  );
}

export default MyBookmarks;
