import { FileTextIcon, ShieldCheckIcon, WorkflowIcon } from "lucide-react";
import React from "react";
import { useNavigate, useParams } from "react-router-dom";

const Entitlement = () => {
  const { name } = useParams();   // ✅ get divisionName from URL
  const navigate = useNavigate();          // ✅ define navigate

  const cards = [
    {
      title:       "Sampling",
      icon:        <ShieldCheckIcon size={28} />,
      color:       "from-violet-500 to-purple-600",
    },
    {
      title:       "Mobile_Internet",
      icon:        <FileTextIcon size={28} />,
      color:       "from-blue-500 to-cyan-500",
    },
    {
      title:       "Disturbance_Allowance",
      icon:        <WorkflowIcon size={28} />,
      color:       "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">

      {/* Header */}
      <div className="text-center mb-8">
       
        <h1 className="text-2xl font-bold text-gray-700 uppercase tracking-widest">
          Entitlement
        </h1>
        <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-indigo-500" />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
        {cards.map((card, index) => (
          <div
            key={index}
            onClick={() => navigate(`/Entitlement/${card.title}`)}
            // ↑ e.g. /ABD/Entitlement/Sampling
            className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 p-6 flex flex-col items-center gap-3 cursor-pointer hover:-translate-y-1 transition-all duration-200"
          >
            <div className={`bg-gradient-to-br ${card.color} text-white rounded-full p-3`}>
              {card.icon}
            </div>
            <p className="text-gray-700 font-semibold text-sm">{card.title}</p>
          </div>
        ))}
      </div>

      {/* Back button */}
      <div className="mt-8">
        <button
          onClick={() => navigate("/")}
          // ↑ goes back to DivisionPage
          className="px-6 py-2 bg-indigo-500 text-white rounded-full text-sm font-semibold hover:bg-indigo-600 transition-all duration-200"
        >
          ← Back
        </button>
      </div>

    </div>
  );
};

export default Entitlement;