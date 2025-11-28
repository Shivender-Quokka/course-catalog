import { Category, Level, SortBy, SortOrder } from "@/app/types";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useStore } from "@/store";
import { ArrowDown, ArrowUp, Funnel, Star, Timer } from "lucide-react";

interface Filter {
  name: string;
  description: string;
  options: string[];
}

type Filters = Record<string, Filter>;

const filters: Filters = {
  level: {
    name: "Level",
    description: "Select course level",
    options: ["Beginner", "Intermediate", "Advanced"],
  },
  category: {
    name: "Category",
    description: "Select course category",
    options: ["Frontend", "Backend", "Fullstack"],
  },
};

const CourseFilter = () => {
  const {
    setSortBy,
    setSortOrder,
    setSelectedCategory,
    setSelectedLevel,
    sortBy,
    sortOrder,
    selectedCategory,
    selectedLevel,
  } = useStore();

  const handleLevelChange = (value: string) => {
    if (!value) setSelectedLevel("all");
    else setSelectedLevel(value as Level);
  };

  const handleCategoryChange = (value: string) => {
    if (!value) setSelectedCategory("all");
    else setSelectedCategory(value as Category);
  };

  const handleSortChange = (value: string) => {
    const [sortBy, sortOrder] = value.split(" ");
    if (!value) {
      setSortBy(null);
      setSortOrder(null);
    } else {
      setSortBy(sortBy as SortBy);
      setSortOrder(sortOrder as SortOrder);
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" aria-label="Course filters">
          <Funnel />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="flex w-80 flex-col gap-4"
        aria-label="Course filter options"
      >
        <FilterCourse
          filter={filters.level}
          changeHandler={handleLevelChange}
          value={selectedLevel}
        />
        <Separator />

        <FilterCourse
          filter={filters.category}
          changeHandler={handleCategoryChange}
          value={selectedCategory}
        />
        <Separator />

        <SortCourses
          changeHandler={handleSortChange}
          value={`${sortBy} ${sortOrder}`}
        />
      </PopoverContent>
    </Popover>
  );
};

export default CourseFilter;

interface FilterCourseProps {
  value: string;
  filter: Filter;
  changeHandler: (value: string) => void;
}

const FilterCourse = ({ filter, changeHandler, value }: FilterCourseProps) => {
  const filterOptions = filter.options.map((option) => (
    <ToggleGroupItem
      key={option}
      value={option.toLowerCase()}
      aria-label={option}
      data-item-value={option.toLowerCase()}
      data-item-type={filter.name.toLowerCase()}
    >
      {option}
    </ToggleGroupItem>
  ));

  return (
    <div
      className="flex flex-col gap-2"
      aria-labelledby={`course__filter--${filter.name.toLowerCase()}`}
    >
      <h4
        className="leading-none font-medium"
        id={`course__filter--${filter.name.toLowerCase()}`}
      >
        {filter.name}
      </h4>
      <p className="text-sm">{filter.description}</p>
      <ToggleGroup type="single" onValueChange={changeHandler} value={value}>
        {filterOptions}
      </ToggleGroup>
    </div>
  );
};

interface SortCourseProps {
  value: string;
  changeHandler: (value: string) => void;
}

const SortCourses = ({ value, changeHandler }: SortCourseProps) => {
  return (
    <div className="flex flex-col gap-2" aria-labelledby="course__filter--sort">
      <h4 className="leading-none font-medium" id="course__filter--sort">
        Sort
      </h4>
      <p className="text-sm">Sort courses by duration and rating</p>
      <ToggleGroup type="single" onValueChange={changeHandler} value={value}>
        <ToggleGroupItem value="duration asc" aria-label="duration ascending">
          <Timer />
          <ArrowUp />
        </ToggleGroupItem>
        <ToggleGroupItem value="duration desc" aria-label="duration descending">
          <Timer />
          <ArrowDown />
        </ToggleGroupItem>

        <ToggleGroupItem value="rating asc" aria-label="rating ascending">
          <Star />
          <ArrowUp />
        </ToggleGroupItem>
        <ToggleGroupItem value="rating desc" aria-label="rating descending">
          <Star />
          <ArrowDown />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
};
