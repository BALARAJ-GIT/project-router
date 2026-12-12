import React, { useEffect, useState } from "react";
import axios from "axios";
import UserCard from "../components/UserCard";
import { axiosInstance } from "../config/axiosinstance";

const UserPage = () => {

  const [users, setUsers] = useState([]);
  const[isLoading,setIsLoading] = useState(true);

  const getUsers = async () => {
    try {
      const response = await axiosInstance.get(
        "/users"
      );

      setUsers(response.data);
      setIsLoading(false)

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);
  if(isLoading)return <h1 className="text-4xl">Loading users</h1>

  return (
    <div className="bg-gray-50 min-h-screen p-8">

      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Users Dashboard
      </h1>

      <p className="text-gray-500 mb-8">
        Manage and view all registered users.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}

      </div>

    </div>
  );
};

export default UserPage;