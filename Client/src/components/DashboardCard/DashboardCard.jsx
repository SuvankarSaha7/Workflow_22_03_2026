import useCountUp from '@/Hooks/useCountUp';
import React from 'react'

const DashboardCard = ({ name, count, icon, lightBg, textColor, borderColor, gradient, duration,onClick }) => {
    const animatedCount = useCountUp(count, duration);
    // ↑ count animates from 0 to target number on every page load
  
      // ✅ ADD THIS — show 0 if animatedCount is somehow NaN
  const safeCount = isNaN(animatedCount) ? 0 : animatedCount

  const formatted = safeCount.toLocaleString()
  // ↑ now it shows "0" instead of "NaN" while loading
   
  
    return (
      <div onClick={onClick} className={`bg-white rounded-2xl border ${borderColor} shadow-sm hover:shadow-md transition-all duration-200 p-5 flex items-center gap-5`}>
        
        {/* Icon */}
        <div className={`${lightBg} ${textColor} p-4 rounded-xl flex items-center justify-center`}>
          {icon}
        </div>
  
        {/* Text */}
        <div>
          <p className="text-sm text-gray-400 font-medium">{name}</p>
          <p className={`text-3xl font-bold ${textColor} mt-0.5 tabular-nums`}>
            {formatted}
            {/* ↑ tabular-nums stops the layout jumping while counting */}
          </p>
        </div>
  
        {/* Gradient bar */}
        <div className={`ml-auto w-1.5 h-12 rounded-full bg-gradient-to-b ${gradient}`} />
  
      </div>
    );
}

export default DashboardCard
