import { Course } from "@/app/types";
import { Button } from "@/components/ui/button";
import { isCourseBookmarked } from "@/lib/utils";
import { useStore } from "@/store";
import { BookmarkMinus, BookmarkPlus } from "lucide-react";

const localBookmarkKey = "my-bookmarks";

function BookmarkCourse() {
  const { selectedCourse, setSelectedCourse, setBookmarkedCourses } =
    useStore();

  const isBookmarked = selectedCourse && isCourseBookmarked(selectedCourse);

  const handleLocalBookmarks = (action: "add" | "remove") => {
    const localBookmarks = localStorage.getItem(localBookmarkKey);
    let bookmarks: Course[] = JSON.parse(localBookmarks || "[]");

    if (action === "add") {
      bookmarks.push(selectedCourse!);
    } else if (action === "remove") {
      bookmarks = bookmarks.filter(
        (bookmark) => bookmark.id !== selectedCourse?.id,
      );
    }

    setBookmarkedCourses(bookmarks);
    localStorage.setItem(localBookmarkKey, JSON.stringify(bookmarks));
  };

  const handleClick = () => {
    if (selectedCourse) {
      const status = !isBookmarked;
      setSelectedCourse({ ...selectedCourse, status: { bookmarked: status } });

      if (status) handleLocalBookmarks("add");
      else handleLocalBookmarks("remove");
    }
  };

  return (
    <Button
      onClick={handleClick}
      className="absolute top-4 right-4 rounded-full shadow-lg"
      aria-label={`${isBookmarked ? "Remove Bookmark" : "Bookmark"}`}
      autoFocus
    >
      {isBookmarked ? <BookmarkMinus /> : <BookmarkPlus />}
    </Button>
  );
}

export default BookmarkCourse;
