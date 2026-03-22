import React, { use, useEffect, useState } from "react";
import Search from "../Searchbar/Search";
import Login from "./Login/Login";
import { BuildingIcon, UsersIcon } from "lucide-react";
import DashboardCard from "../DashboardCard/DashboardCard";
import Modal from "../Modal/Modal";

const Dashboard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [divisions, setDivisions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [users, setUsers] = useState([]);

  // fetching the divisions data

  useEffect(() => {
    const FetchDivisions = () => {
      setLoading(true);
      fetch("http://127.0.0.1:8000/divisions")
        .then((res) => {
          if (!res.ok) throw new Error("Faild to fetch the divisions");
          return res.json();
        })
        .then((data) => {
          setDivisions(data);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    };

    const FetchUserDetails = () => {
      setLoading(true);
      fetch("http://127.0.0.1:8000/users")
        .then((res) => {
          if (!res.ok) throw new Error("Faild to fetch the users detiled");
          return res.json();
        })
        .then((data) => {
          setUsers(data);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    };

    FetchDivisions();
    FetchUserDetails();
  }, []);

  const colors = [
    "bg-indigo-100 text-indigo-700 border-indigo-200",
    "bg-blue-100   text-blue-700   border-blue-200",
    "bg-violet-100 text-violet-700 border-violet-200",
    "bg-teal-100   text-teal-700   border-teal-200",
    "bg-emerald-100 text-emerald-700 border-emerald-200",
    "bg-cyan-100   text-cyan-700   border-cyan-200",
    "bg-pink-100   text-pink-700   border-pink-200",
    "bg-rose-100   text-rose-700   border-rose-200",
    "bg-amber-100  text-amber-700  border-amber-200",
    "bg-orange-100 text-orange-700 border-orange-200",
    "bg-purple-100 text-purple-700 border-purple-200",
    "bg-slate-100  text-slate-700  border-slate-200",
  ];

  const cards = [
    {
      name: "Total Divisions",
      count: divisions.length,
      icon: <BuildingIcon size={24} />,
      gradient: "from-indigo-500 to-blue-600",
      lightBg: "bg-indigo-50",
      textColor: "text-indigo-600",
      borderColor: "border-indigo-100",
    },
    {
      name: "Total Active Users",
      count: 13786,
      icon: <UsersIcon size={24} />,
      gradient: "from-emerald-500 to-teal-600",
      lightBg: "bg-emerald-50",
      textColor: "text-emerald-600",
      borderColor: "border-emerald-100",
    },
  ];

  // ── Loading state ─────────────────────────────────────────────
  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-400 text-sm animate-pulse">Loading...</p>
      </div>
    );

  // ── Error state ───────────────────────────────────────────────
  if (error)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-red-400">❌ {error}</p>
      </div>
    );

  return (
    <div className="h-full flex flex-col bg-gray-100 py-4 px-6 overflow-hidden">
      {/* Top portion */}
      <div className="flex justify-between items-center mb-8">
        <Search />
        <Login />
      </div>

      {/* Dashboard heading */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        {/* <div className="mt-2 h-1 w-12 rounded-full bg-indigo-500" /> */}
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mb-10">
        {cards.map((card, index) => (
          <DashboardCard
            key={index}
            name={card.name}
            count={card.count} // ← 124 or 13786
            duration={card.duration} // ← how fast to count
            icon={card.icon}
            gradient={card.gradient}
            lightBg={card.lightBg}
            textColor={card.textColor}
            borderColor={card.borderColor}
            onClick={() => {
              if (card.name === "Total Divisions") {
                setIsOpen(true);
              }
            }}
          />
        ))}
      </div>

      {/* Empty State */}
      {divisions.length === 0 && (
        <div className="text-center mt-20 text-gray-400">
          <p className="text-5xl mb-4">📂</p>
          <p className="text-lg font-medium">No divisions found</p>
          <p className="text-sm mt-1">Seed your database first</p>
        </div>
      )}

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <div className="grid grid-cols-4 gap-3">
          {divisions.map((division, index) => (
            <div
              key={divisions.DIV_ID || index}
              className={`px-3 py-2.5 rounded-xl border text-center text-sm font-semibold
              hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-pointer
              ${colors[index % colors.length]}
            `}
            >
              {division.DIV_CODE}
            </div>
          ))}
        </div>
      </Modal>

      {/* table all users data */}

      <div className="flex-1 overflow-hidden w-full bg-white px-5 py-4 rounded-lg">
        {/* Table wrapper — scrolls both X and Y */}
        <div className="overflow-y-auto h-full rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm border-collapse">
            {/* Header — sticky so it stays while scrolling */}
            <thead className="sticky top-0 z-10">
              <tr className="bg-[#1F3864] text-white">
                {[
                  "Name",
                  "Employee ID",
                  "Email",
                  "Gender",
                  "Company Code",
                  "Level",
                  "Grade",
                  "Division",
                  "Division 1",
                  "Unit",
                ].map((header, index) => (
                  <th
                    key={index}
                    className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider whitespace-nowrap border-r border-blue-800 last:border-r-0"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Body */}

            <tbody>
              {users.map((user, index) => (
                <tr
                  key={index}
                  className={`
              border-b border-gray-100 transition-colors duration-150
              hover:bg-indigo-50 cursor-pointer
              ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}
            `}
                >
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className="block max-w-[120px] truncate font-medium text-gray-800"
                      title={user.name}
                      // ↑ title shows full name on hover as tooltip
                    >
                      {user.name}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-gray-600">
                    {user.user_id}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className="block max-w-[150px] truncate text-gray-600"
                      title={user.email_id}
                    >
                      {user.email_id}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold
                ${
                  user.Gender === "Male"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-pink-100 text-pink-700"
                }
              `}
                    >
                      {user.Gender}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-gray-600">
                    {user.Company_code}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded-md text-xs font-semibold">
                      {user.Level}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-md text-xs font-semibold">
                      {user.Grade}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-gray-600">
                    {user.Division}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-gray-600">
                    {user.Division1}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className="block max-w-[120px] truncate text-gray-600"
                      title={user.Unit}
                    >
                      {user.Unit}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer — row count */}
        {/* <div className="mt-3 px-1 flex justify-between items-center">
          <p className="text-xs text-gray-400">
            Showing{" "}
            <span className="font-semibold text-gray-600">{users.length}</span>{" "}
            records
          </p>
        </div> */}
      </div>
    </div>
  );
};

export default Dashboard;
