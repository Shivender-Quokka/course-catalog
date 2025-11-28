"use client";

import { useStore } from "@/store";
import {
  List,
  useDynamicRowHeight,
  type RowComponentProps,
} from "react-window";
import { Course } from "../types";
import CourseCard from "./CourseCard";
import CourseDetailsDialog from "./dialogs/CourseDetailsDialog";
import CourseFilter from "./ui/CourseFilter";
import CourseSearch from "./ui/CourseSearch";

const CourseList = () => {
  const { visibleCourses, isLoading, error } = useStore();

  const rowHeight = useDynamicRowHeight({
    defaultRowHeight: 250,
  });

  if (isLoading)
    return <div className="grid h-full place-content-center">Loading...</div>;

  if (error)
    return (
      <div className="error grid h-full place-content-center">
        Something went wrong
      </div>
    );

  return (
    <>
      <section className="flex h-full flex-col gap-4 overflow-auto">
        <header className="flex flex-wrap items-center justify-between gap-2 p-2 sm:flex-row">
          <h2 className="text-lg">Available Courses</h2>
          <div className="flex gap-2 max-sm:justify-end">
            <CourseSearch />
            <CourseFilter />
          </div>
        </header>

        <List
          rowComponent={CourseRow}
          rowCount={visibleCourses.length}
          rowHeight={rowHeight}
          rowProps={{ courses: visibleCourses }}
        />
      </section>

      <CourseDetailsDialog />
    </>
  );
};

export default CourseList;

const CourseRow = ({
  index,
  style,
  courses,
}: RowComponentProps<{ courses: Course[] }>) => {
  const course = courses[index];
  return (
    <li style={style} className="list-none px-2" role="listitem">
      <CourseCard course={course} />
    </li>
  );
};
