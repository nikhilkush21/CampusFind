// components/SearchBar.jsx - a search input with an icon
import { Search } from "lucide-react";

function SearchBar({ value, onChange, placeholder = "Search by name, category, location, building or department" }) {
  return (
    <div className="search-box">
      <Search size={18} />
      <input
        type="text"
        name="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}

export default SearchBar;
