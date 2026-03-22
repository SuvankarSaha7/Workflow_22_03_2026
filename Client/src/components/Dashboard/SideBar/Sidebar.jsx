import React from "react";

const Sidebar = () => {
  return (
    // Then add class to sidebar wrapper:
<div className="h-screen sticky top-0 flex-shrink-0 overflow-y-auto sidebar-scroll">
      {/* Header */}
      <div className="p-6 pb-4 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-800">Filters</h2>
      </div>

      {/* Filters content */}
      <div className="flex-1 p-6 space-y-6 overflow-y-auto">
        {/* Level */}
        <div className="space-y-2">
          <label
            htmlFor="level"
            className="block text-sm font-bold text-gray-700"
          >
            Level
          </label>
          <input
            id="level"
            type="text"
            placeholder="e.g. Level 7"
            className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded 
                     focus:outline-none focus:ring-2 focus:ring-indigo-500/30 
                     focus:border-indigo-500 transition-all duration-200
                     placeholder:text-gray-400"
          />
        </div>

        {/* Grade */}
        <div className="space-y-2">
          <label
            htmlFor="grade"
            className="block text-sm font-bold text-gray-700"
          >
            Grade
          </label>
          <input
            id="grade"
            type="text"
            placeholder="e.g. TG1"
            className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded 
                     focus:outline-none focus:ring-2 focus:ring-indigo-500/30 
                     focus:border-indigo-500 transition-all duration-200
                     placeholder:text-gray-400"
          />
        </div>

        {/* Division */}
        <div className="space-y-2">
          <label
            htmlFor="division"
            className="block text-sm font-bold text-gray-700"
          >
            Division 1
          </label>
          <input
            id="division"
            type="text"
            placeholder="e.g. ABD"
            className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded 
                     focus:outline-none focus:ring-2 focus:ring-indigo-500/30 
                     focus:border-indigo-500 transition-all duration-200
                     placeholder:text-gray-400"
          />
        </div>

        {/* workflow type */}

        <div className="space-y-2">
          <label
            htmlFor="workflow"
            className="block text-sm font-bold text-gray-700"
          >
            Report Type
          </label>
          <input
            id="workflow"
            type="text"
            placeholder="e.g. Travel"
            className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded 
                     focus:outline-none focus:ring-2 focus:ring-indigo-500/30 
                     focus:border-indigo-500 transition-all duration-200
                     placeholder:text-gray-400"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="function"
            className="block text-sm font-bold text-gray-700"
          >
            Function
          </label>
          <input
            id="function"
            type="text"
            placeholder="e.g. ABD_FN_FIN"
            className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded 
                     focus:outline-none focus:ring-2 focus:ring-indigo-500/30 
                     focus:border-indigo-500 transition-all duration-200
                     placeholder:text-gray-400"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="unit"
            className="block text-sm font-bold text-gray-700"
          >
            Unit
          </label>
          <input
            id="unit"
            type="text"
            placeholder="e.g. Unit"
            className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded 
                     focus:outline-none focus:ring-2 focus:ring-indigo-500/30 
                     focus:border-indigo-500 transition-all duration-200
                     placeholder:text-gray-400"
          />
        </div>

      
      </div>
  

      {/* Optional footer / actions */}
      <div className="grid grid-cols-2 gap-10 px-6 border-t border-gray-100 mx-auto font-bold">
      <button
          type="button"
          className="w-full py-1.5 px-2 py-3 bg-indigo-600 text-white font-medium text-sm
             rounded-sm hover:bg-indigo-700 transition-colors duration-200
             focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Apply Filters
        </button>
      <button
          type="button"
          className="w-full py-1.5 px-2 bg-indigo-600 text-white font-medium text-sm
          rounded-sm hover:bg-indigo-700 transition-colors duration-200
          focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Reset
        </button>
       
      
      </div>
    </div>
  );
};

export default Sidebar;
