import React from "react";
import { CiSearch } from "react-icons/ci";


const Search = () => {
  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        placeholder="Search by name, employee id, email"
        className="bg-white text-gray-600 rounded-lg border border-gray-300
      pl-10 pr-4 py-3 font-normal w-full text-sm focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-400 
      transition-all"
      />
      <div className="absolute right-0 inset-y-3 flex items-center pr-3 pointer-events-none">
      <CiSearch size={18} className="text-gray-400"/>
      </div>
    </div>
  
  );
};

export default Search;
