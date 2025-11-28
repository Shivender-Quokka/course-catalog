import { Input } from "@/components/ui/input";
import { useStore } from "@/store";
import useDebounce from "../../_hooks/useDebounce";

const CourseSearch = () => {
  const { setSearchText } = useStore();

  const handleSearch = (value: string) => {
    setSearchText(value);
  };

  const debouncedSearch = useDebounce<string>(handleSearch, 1000);

  return (
    <div>
      <Input
        type="search"
        placeholder="Search by title"
        onChange={(e) => debouncedSearch(e.target.value)}
        aria-label="Search by title"
      />
    </div>
  );
};

export default CourseSearch;
