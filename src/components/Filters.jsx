import { useState, useContext } from "react";
import { CompanyContext } from "../context/CompanyContext";

const Filters = () => {
  const { setFilters } = useContext(CompanyContext);
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    setFilters({ name_like: search }); // ✅ JSON Server partial match
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="Search by company name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-2 py-1 rounded"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-500 text-white px-4 py-1 rounded"
      >
        Search
      </button>
    </div>
  );
};

export default Filters;
