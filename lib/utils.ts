import { Course } from "@/app/types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isCourseBookmarked(selectedCourse: Course) {
  let status = selectedCourse.status?.bookmarked;
  if (!status) {
    const bookmarks: Course[] = JSON.parse(
      localStorage.getItem("my-bookmarks") || "[]",
    );
    status = bookmarks.some((bookmark) => bookmark.id === selectedCourse.id);
  }
  return status;
}
