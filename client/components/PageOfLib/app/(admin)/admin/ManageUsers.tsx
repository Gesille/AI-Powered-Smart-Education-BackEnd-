/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { useState, useEffect } from "react";
import {
  useDeleteUserMutation,
  useGetAllUsersQuery,
  useUpdateUserRoleMutation,
} from "@/redux/features/user/userApi";
import { Modal, Button, MenuItem, Select, FormControl, InputLabel } from "@mui/material";
import toast from "react-hot-toast";
import { useGetUserBooksQuery } from "@/redux/features/Book/bookApi";
import { FaEye, FaTrash } from "react-icons/fa"; // أيقونات للمشاهدة والحذف
import { useRouter } from "next/router";

interface Book {
  _id: string;
  title: string;
}

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  books?: Book[];
}

const ManageUsers = () => {
  const router = useRouter(); 
  const { isLoading, data, refetch } = useGetAllUsersQuery({});
  const [deleteUser] = useDeleteUserMutation();
  const [updateUserRole] = useUpdateUserRoleMutation();

  const [users, setUsers] = useState<User[]>([]); // حالة لتخزين المستخدمين محليًا
  const [openModal, setOpenModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const { data: books, isLoading: booksLoading } = useGetUserBooksQuery(
    selectedUser?._id || "",
    { skip: !selectedUser }
  );

  useEffect(() => {
    if (data?.users) {
      setUsers(data.users); // تحديث البيانات المحلية عند تحميل البيانات من الخادم
    }
  }, [data]);

  const handleDeleteClick = (user: User) => {
    setUserToDelete(user);
    setOpenModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (userToDelete) {
      try {
        await deleteUser(userToDelete._id).unwrap();
        setOpenModal(false);
        setUsers((prevUsers) =>
          prevUsers.filter((user) => user._id !== userToDelete._id)
        ); // حذف المستخدم من البيانات المحلية
        toast.success("User deleted successfully!");
      } catch (error) {
        toast.error("Failed to delete user.");
      }
    }
  };

 const handleRoleChange = async (user: User, newRole: string) => {
    try {
      await updateUserRole({ email: user.email, role: newRole }).unwrap();
      setUsers((prevUsers) =>
        prevUsers.map((u) =>
          u._id === user._id ? { ...u, role: newRole } : u
        )
      );
      toast.success("User role updated successfully!");

      // إذا كان الدور الجديد هو "teacher"، التنقل إلى Sidebar الخاص بـ Teacher
      if (newRole === "teacher") {
        router.push("/teacher"); // استبدل "/teacher/sidebar" بالمسار المناسب لصفحة الـ Sidebar
      }
    } catch (error) {
      toast.error("Failed to update user role.");
    }
  };
  const handleViewBooks = (user: User) => {
    if (user) {
      setSelectedUser(user);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-6 mt-4 gap-6 bg-gray-50">
      <div className="w-full flex justify-between items-center mb-4">
        <h2 className="text-3xl font-semibold text-gray-800">
          Manage Users ({users.length || 0})
        </h2>
        <input
          type="text"
          placeholder="Search Users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="w-full bg-white p-4 shadow-lg rounded-lg overflow-x-auto">
        <table className="min-w-full text-left border-collapse border border-gray-300">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="border p-4">#</th>
              <th className="border p-4">Name</th>
              <th className="border p-4">Email</th>
              <th className="border p-4">Role</th>
              <th className="border p-4">Number of Books</th>
              <th className="border p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {users
              .filter((user: User) => user.email.includes(searchTerm))
              .map((user: User, index: number) => {
                const userBooksCount = user.books ? user.books.length : 0;
                return (
                  <tr key={user._id} className="hover:bg-gray-100">
                    <td className="border p-4 text-center">{index + 1}</td>
                    <td className="border p-4">{user.name}</td>
                    <td className="border p-4">{user.email}</td>
                    <td className="border p-4">
                      <FormControl fullWidth>
                        <Select
                          labelId={`role-select-label-${user._id}`}
                          value={user.role}
                          onChange={(e) => handleRoleChange(user, e.target.value)}
                        >
                          <MenuItem value="user">User</MenuItem>
                          <MenuItem value="teacher">Teacher</MenuItem>
                          <MenuItem value="admin">Admin</MenuItem>
                        </Select>
                      </FormControl>
                    </td>
                    <td className="border p-4 text-center">{userBooksCount}</td>
                    <td className="border p-4 text-center">
                      <button
                        className="text-blue-600 hover:text-blue-800 mr-2 transition duration-200"
                        onClick={() => handleViewBooks(user)}
                      >
                        <FaEye />
                      </button>
                      <button
                        className="text-red-600 hover:text-red-800 transition duration-200"
                        onClick={() => handleDeleteClick(user)}
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
      {/* باقي الكود كما هو */}
    </div>
  );
};

export default ManageUsers;
