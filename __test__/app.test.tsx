// __test__/CourseList.test.tsx
import CourseList from "@/app/_components/CourseList";
import courseData from "@/data/courses.json";
import StoreProvider from "@/store";
import "@testing-library/jest-dom";
import { render, screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import resizeObserver from "resize-observer-polyfill";

global.ResizeObserver = resizeObserver;

jest.mock("@/app/_hooks/useFetch", () => ({
  __esModule: true,
  default: () => ({
    data: courseData,
    isLoading: false,
    error: null,
  }),
}));

describe("Course Catalog Tests ", () => {
  describe("Search", () => {
    beforeEach(() => {
      render(
        <StoreProvider>
          <CourseList />
        </StoreProvider>,
      );
    });

    it("filter courses by search text", async () => {
      const searchInput = screen.getByRole("searchbox");
      await userEvent.type(searchInput, "docker");

      jest.advanceTimersByTime(1000);

      await waitFor(() => {
        expect(screen.getAllByRole("listitem")).toHaveLength(1);
      });
      expect(screen.queryByText("React Fundamentals")).not.toBeInTheDocument();
    });
  });

  describe("CourseDetailsDialog & Bookmark", () => {
    beforeEach(async () => {
      render(
        <StoreProvider>
          <CourseList />
        </StoreProvider>,
      );

      // Open dialog once per test
      const courseCard = screen.getByAltText(/react fundamentals/i);
      await userEvent.click(courseCard);
    });

    it("Opens course details dialog on card click", () => {
      const dialog = screen.getByRole("dialog");
      expect(dialog).toBeVisible();
    });

    it("toggles bookmark button inside dialog", async () => {
      const dialog = screen.getByRole("dialog");
      const bookmarkButton = within(dialog).getByRole("button", {
        name: /bookmark/i,
      });

      expect(bookmarkButton).toBeInTheDocument();
      expect(bookmarkButton).toHaveAttribute(
        "aria-label",
        expect.stringContaining("Bookmark"),
      );

      await userEvent.click(bookmarkButton);

      expect(bookmarkButton).toHaveAttribute(
        "aria-label",
        expect.stringContaining("Remove Bookmark"),
      );
    });

    it("Closes dialog on close button click", async () => {
      const dialog = screen.getByRole("dialog");
      const closeBtn = within(dialog).getByRole("button", { name: /close/i });
      await userEvent.click(closeBtn);
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
