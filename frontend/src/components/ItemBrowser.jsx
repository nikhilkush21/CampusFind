// components/ItemBrowser.jsx - shared list with search and filters (used by Lost and Found pages)
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api.js";
import ItemCard from "./ItemCard.jsx";
import SearchBar from "./SearchBar.jsx";

const emptyFilters = { search: "", category: "", location: "", department: "", date: "" };

function ItemBrowser({ type }) {            // type is "Lost" or "Found"
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState(emptyFilters);
  const [loading, setLoading] = useState(true);

  // Load the category list once
  useEffect(() => {
    api.get("/items/categories").then((res) => setCategories(res.data.categories));
  }, []);

  // Load items again whenever the type or any filter changes
  useEffect(() => {
    setLoading(true);
    const params = { type };
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params[key] = value;   // skip empty filters
    });

    api
      .get("/items", { params })
      .then((res) => setItems(res.data.items))
      .catch(() => toast.error("Could not load items"))
      .finally(() => setLoading(false));
  }, [type, filters]);

  const updateFilter = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <div className="filter-panel card">
        <SearchBar value={filters.search} onChange={updateFilter} />
        <div className="filter-grid">
          <select name="category" value={filters.category} onChange={updateFilter}>
            <option value="">All categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input name="location" placeholder="Location (e.g. Library)" value={filters.location} onChange={updateFilter} />
          <input name="department" placeholder="Department" value={filters.department} onChange={updateFilter} />
          <input name="date" type="date" value={filters.date} onChange={updateFilter} />
          <button className="btn btn-outline" onClick={() => setFilters(emptyFilters)}>Clear filters</button>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading items...</div>
      ) : items.length === 0 ? (
        <div className="empty card">No items match your search.</div>
      ) : (
        <div className="grid">
          {items.map((item) => (
            <ItemCard key={item._id} item={item} showClaim={type === "Found"} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ItemBrowser;
