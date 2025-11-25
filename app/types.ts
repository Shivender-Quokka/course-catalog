export type Level = "Beginner" | "Intermediate" | "Advanced"

export interface Review {
    "id": string, "author": string, "text": string
}

export interface Course {
    "id": string,
    "title": string,
    "category": string,
    "level": Level,
    "rating": number,
    "duration": number,
    "description": string,
    "image": string,
    "reviews": Review[]
}

export interface ApiResponse<T> {
  status: boolean;
  code: number;
  data: T;
  message: string;
}