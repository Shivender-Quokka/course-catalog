import { Star } from "lucide-react";

export function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center space-x-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < Math.floor(rating)
              ? "fill-current text-yellow-400"
              : "text-gray-300"
          }`}
        />
      ))}
      <span className="text-muted-foreground ml-1 text-sm">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}
