import React from "react";

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="relative hidden md:block">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        type="text"
        placeholder="Search"
        className="bg-gray-900 text-white border border-gray-700 rounded-full px-4 py-1 pl-10 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-yellow-400"
      />
      <svg
        className="absolute left-3 top-2.5 text-gray-400 h-4 w-4"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1116.65 5.65a7.5 7.5 0 010 10.6z"
        />
      </svg>
    </div>
  );
};

export default SearchBar;
