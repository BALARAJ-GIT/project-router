import React from "react";

const UserCard = ({ user }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

      {/* User Header */}
      <div className="flex items-center gap-4 mb-5">

        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold uppercase">
          {user.name.firstname.charAt(0)}
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-800 capitalize">
            {user.name.firstname} {user.name.lastname}
          </h2>

          <p className="text-sm text-gray-500">
            @{user.username}
          </p>
        </div>

      </div>

      {/* User Details */}
      <div className="space-y-4">

        <div>
          <p className="text-xs text-gray-400 uppercase font-semibold">Email</p>
          <p className="text-gray-700 font-medium break-all">{user.email}</p>
        </div>

        <div>
          <p className="text-xs text-gray-400 uppercase font-semibold">Phone</p>
          <p className="text-gray-700 font-medium">{user.phone}</p>
        </div>

        <div>
          <p className="text-xs text-gray-400 uppercase font-semibold">Address</p>
          <p className="text-gray-700 font-medium capitalize">
            {user.address.street}, {user.address.city}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-400 uppercase font-semibold">Zip Code</p>
          <p className="text-gray-700 font-medium">{user.address.zipcode}</p>
        </div>

      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">

        <span className="text-sm text-gray-500">
          User ID: #{user.id}
        </span>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition">
          View Profile
        </button>

      </div>

    </div>
  );
};

export default UserCard;