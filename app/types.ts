export type Level = "beginner" | "intermediate" | "advanced" | "all";
export type Category = "frontend" | "backend" | "fullstack" | "all";
export type SortBy = "duration" | "rating" | null;
export type SortOrder = "asc" | "desc" | null;

export interface Status {
  purchased?: boolean;
  bookmarked?: boolean;
}

export interface Review {
  id: string;
  author: string;
  text: string;
}

export interface Course {
  id: string;
  title: string;
  category: Exclude<Category, "all">;
  level: Exclude<Level, "all">;
  rating: number;
  duration: number;
  description: string;
  image: string;
  reviews: Review[];
  status?: Status;
}

export interface ApiResponse<T> {
  status: boolean;
  code: number;
  data: T;
  message: string;
}
