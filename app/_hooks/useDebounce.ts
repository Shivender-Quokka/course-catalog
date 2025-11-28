"use client";

import { useCallback, useRef } from "react";

function useDebounce<T>(fn: (args: T) => void, delay: number) {
  const timeout = useRef<NodeJS.Timeout | null>(null);

  return useCallback(
    (args: T) => {
      if (timeout.current) clearTimeout(timeout.current);

      timeout.current = setTimeout(function () {
        console.group(fn.length)
        fn(args);
      }, delay);
    },
    [fn, delay],
  );
}

export default useDebounce;
