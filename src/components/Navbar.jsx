import React from 'react';
import { useContext } from 'react';
import { Navigate, NavLink, useLocation } from "react-router";
import { Auth } from '../Context/AuthContext';

const Navbar = () => {

    const {loggedInUser} = useContext(Auth)
    let data = useLocation();
    console.log(data);


    
  return (
    <div className="w-64 min-h-screen bg-gray-900 text-white p-6">

      <h1 className="text-2xl font-bold mb-10 text-blue-400">
        My Dashboard
      </h1>

      <div className="flex flex-col gap-5">

        <NavLink
          to="/main"
          end
          className={({ isActive }) =>
            `p-3 rounded-lg transition-all ${
              isActive
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-700 text-gray-300"
            }`
          }
        >
          🏠 Home
        </NavLink>

        <NavLink
          to="/main/users"
          className={({ isActive }) =>
            `p-3 rounded-lg transition-all ${
              isActive
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-700 text-gray-300"
            }`
          }
        >
          👥 Users
        </NavLink>

        <NavLink
          to="/main/product"
          className={({ isActive }) =>
            `p-3 rounded-lg transition-all ${
              isActive
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-700 text-gray-300"
            }`
          }
        >
          🛍️ Products
        </NavLink>
        <button
        onClick={()=>{
            localStorage.removeItem("loggedinUser")
            setLoggedInUser(null)
            
            
        }} 
        className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-xs transition-all duration-150 hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus:ring-2 focus:ring-red-500/30 focus:outline-none active:scale-95 cursor-pointer">
            lagout
        </button>

      </div>

    </div>
  );
};

export default Navbar;