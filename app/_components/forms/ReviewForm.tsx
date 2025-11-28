import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useStore } from "@/store";

import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

interface Props {
  closeDialog: () => void;
}

function ReviewForm({ closeDialog }: Props) {
  const [review, setReview] = useState({
    author: "",
    text: "",
  });

  const { selectedCourse, setSelectedCourse } = useStore();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = {
      id: uuidv4(),
      ...review,
    };

    if (selectedCourse) {
      const updateCourseReviews = { ...selectedCourse };

      updateCourseReviews.reviews.push(payload);

      setSelectedCourse(updateCourseReviews);
    }

    closeDialog();
  };

  const handleFormUpdate = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const name = e.target.name;
    const value = e.target.value;

    setReview((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit}>
        <FieldSet>
          <FieldLegend>Add a review</FieldLegend>
          <FieldDescription>
            The review will appear in the course details.
          </FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="author-name">Author</FieldLabel>
              <Input
                id="author-name"
                autoComplete="off"
                placeholder="John Doe"
                onChange={handleFormUpdate}
                name="author"
                required
                maxLength={100}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="review">Review</FieldLabel>
              <Textarea
                id="review"
                autoComplete="off"
                placeholder="Enter text here..."
                name="text"
                onChange={handleFormUpdate}
                required
                maxLength={200}
                rows={5}
                className="max-h-44 resize-none"
              />
            </Field>
            <Field orientation="horizontal">
              <Button type="submit">Submit</Button>
              <DialogClose asChild>
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              </DialogClose>
            </Field>
          </FieldGroup>
        </FieldSet>
      </form>
    </div>
  );
}

export default ReviewForm;
