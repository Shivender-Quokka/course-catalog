import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useStore } from "@/store";
import CourseCard from "../CourseCard";
import ReviewList from "../ReviewList";
import BookmarkCourse from "../ui/BookmarkCourse";
import AddReviewDialog from "./AddReviewDialog";

const CourseDetailsDialog = () => {
  const { selectedCourse, setSelectedCourse } = useStore();

  const handleCloseDialog = (open: boolean) => {
    if (!open) setSelectedCourse(null);
  };

  if (!selectedCourse) return null;

  return (
    <Dialog open={!!selectedCourse} onOpenChange={handleCloseDialog}>
      <DialogHeader>
        <DialogTitle>{selectedCourse.title}</DialogTitle>
        <DialogDescription>{selectedCourse.description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className="flex max-h-11/12 flex-col gap-4 overflow-auto sm:max-w-xl sm:min-w-11/12"
        aria-label="Filter"
      >
        <div className="relative">
          <CourseCard course={selectedCourse} />
          <BookmarkCourse />
        </div>
        <ReviewList course={selectedCourse} />
        <AddReviewDialog />
      </DialogContent>
    </Dialog>
  );
};

export default CourseDetailsDialog;
