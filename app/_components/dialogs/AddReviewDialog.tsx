import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import ReviewForm from "../forms/ReviewForm";

function AddReviewDialog() {
  const [open, setOpen] = useState(false);

  const handleOpenChange = (open: boolean) => {
    setOpen(open);
  };

  const handleCloseDialog = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogHeader>
        <DialogTitle>
          <DialogTrigger asChild>
            <Button className="float-right">Post Review</Button>
          </DialogTrigger>
        </DialogTitle>
        <DialogDescription></DialogDescription>
      </DialogHeader>
      <DialogContent>
        <ReviewForm closeDialog={handleCloseDialog} />
      </DialogContent>
    </Dialog>
  );
}

export default AddReviewDialog;
