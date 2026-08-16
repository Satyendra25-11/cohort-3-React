import React from "react";

const UserCard = ({ user }) => {


    
  return (
    <div className="max-w-sm w-full bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 h-28 relative">
        <img
          src={`https://ui-avatars.com/api/?name=${user.name.firstname}+${user.name.lastname}&background=random&size=128`}
          alt="User"
          className="w-24 h-24 rounded-full border-4 border-white absolute left-1/2 -translate-x-1/2 top-14"
        />
      </div>

      {/* Body */}
      <div className="pt-16 pb-6 px-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800 capitalize">
          {user.name.firstname} {user.name.lastname}
        </h2>

        <p className="text-indigo-500 font-medium">@{user.username}</p>

        <div className="mt-6 space-y-3 text-left">
          <div className="flex items-center gap-3">
            <span className="text-xl">📧</span>
            <p className="text-gray-700 text-sm">{user.email}</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xl">📞</span>
            <p className="text-gray-700 text-sm">{user.phone}</p>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-xl">📍</span>
            <p className="text-gray-700 text-sm">
              {user.address.number}, {user.address.street},
              <br />
              {user.address.city} - {user.address.zipcode}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xl">🆔</span>
            <p className="text-gray-700 text-sm">
              User ID: {user.id}
            </p>
          </div>
        </div>

        <button className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition">
          View Profile
        </button>
      </div>
    </div>
  );
};

export default UserCard;