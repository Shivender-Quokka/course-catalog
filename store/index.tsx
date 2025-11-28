"use client";

import useFetch from "@/app/_hooks/useFetch";
import { Category, Course, Level, SortBy, SortOrder } from "@/app/types";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface StoreContextValue {
  isLoading: boolean;
  error: unknown;
  searchText: string;
  selectedCategory: Category;
  selectedLevel: Level;
  sortBy: SortBy;
  sortOrder: SortOrder;
  visibleCourses: Course[];
  selectedCourse: Course | null;
  bookmarkedCourses: Course[];
  setBookmarkedCourses: (courses: Course[]) => void;
  setSelectedCourse: (course: Course | null) => void;
  setSearchText: (text: string) => void;
  setSortBy: (sortBy: SortBy) => void;
  setSortOrder: (sortOrder: SortOrder) => void;
  setSelectedLevel: (selectedLevel: Level) => void;
  setSelectedCategory: (selectedCategory: Category) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

interface Props {
  children: ReactNode;
}

function StoreProvider({ children }: Props) {
  const { data, isLoading, error } = useFetch<Course[]>("/api/courses");

  const [searchText, setSearchText] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<Level>("all");
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const [sortBy, setSortBy] = useState<SortBy>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>(null);
  const [bookmarkedCourses, setBookmarkedCourses] = useState<Course[]>([]);

  function loadInitialBookmarks() {
    setBookmarkedCourses(
      JSON.parse(localStorage.getItem("my-bookmarks") || "[]"),
    );
  }

  useEffect(() => {
    loadInitialBookmarks();
  }, []);

  const visibleCourses = useMemo(() => {
    let results = data || [];
    // Apply search, sort, filters

    if (searchText) {
      const searchedText = searchText.trim().toLowerCase();

      const filterCourses = results.filter((course) =>
        course.title.toLowerCase().includes(searchedText),
      );

      results = filterCourses;
    }

    if (selectedCategory !== "all") {
      results = results.filter(
        (course) => course.category.toLowerCase() === selectedCategory,
      );
    }

    if (selectedLevel !== "all") {
      results = results.filter(
        (course) => course.level.toLowerCase() === selectedLevel,
      );
    }

    if (sortBy !== null && sortOrder !== null) {
      results = results.sort((a, b) =>
        sortOrder === "asc" ? a[sortBy] - b[sortBy] : b[sortBy] - a[sortBy],
      );
    }

    return results;
  }, [data, searchText, selectedCategory, selectedLevel, sortBy, sortOrder]);

  return (
    <StoreContext
      value={{
        isLoading,
        error,
        sortBy,
        sortOrder,
        searchText,
        selectedLevel,
        selectedCourse,
        visibleCourses,
        bookmarkedCourses,
        setSortBy,
        setSortOrder,
        setSearchText,
        setSelectedLevel,
        selectedCategory,
        setSelectedCourse,
        setSelectedCategory,
        setBookmarkedCourses,
      }}
    >
      {children}
    </StoreContext>
  );
}

export default StoreProvider;

export const useStore = () => {
  const ctx = useContext(StoreContext);

  if (!ctx) {
    throw new Error("useStore must be used within StoreProvider");
  }

  return ctx;
};
