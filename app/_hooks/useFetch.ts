"use client";

import { useEffect, useState } from "react";
import { ApiResponse } from "../types";

export default function useFetch<T>(url: string,): {
  data: T | null;
  isLoading: boolean;
  error: unknown;
} {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<unknown | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(url);
        const resData = (await response.json()) as ApiResponse<T>;
        setData(resData.data);
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [url]);

  return { data, isLoading, error };
}
