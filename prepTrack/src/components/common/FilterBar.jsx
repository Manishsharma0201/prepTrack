import { Search, FilterX } from "lucide-react";
import Button from "./Button";

function FilterBar({
  searchTerm,
  onSearchChange,
  placeholder = "Search...",
  onClear,
  children,
}) {
  return (
    <div className="filter-bar">
      <div className="relative flex-1 min-w-[180px]">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          type="search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="form-control pl-10"
        />
      </div>

      {children}

      <Button
        variant="secondary"
        icon={FilterX}
        onClick={onClear}
      >
        Clear Filters
      </Button>
    </div>
  );
}

export default FilterBar;