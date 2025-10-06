/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/router";
import { Modal, Button } from "@mui/material";
import {
  useCreateCategoryMutation,
  useGetCategoriesQuery,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} from "@/redux/features/category/categoryApi";
import z from "zod";

type Props = {};

const ManageCategories = (props: Props) => {
  const router = useRouter();
  const { data: categories, isLoading: categoriesLoading, refetch } = useGetCategoriesQuery({});
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const [newCategory, setNewCategory] = useState({ catTitle: "", catDesc: "" });
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const handleCategoryCreateOrUpdate = async () => {
    const categorySchema = z.object({
      catTitle: z.string().min(1, "Title is required"),
      catDesc: z.string().min(1, "Description is required"),
    });
    const validationResult = categorySchema.safeParse(newCategory);

    if (!validationResult.success) {
      let errorMsg = "";
      validationResult.error.issues.forEach((issue) => {
        errorMsg += `${issue.path[0]}: ${issue.message}\n`;
      });
      toast.error(errorMsg);
      return;
    }

    if (isEditing && selectedCategory) {
      // تعديل التصنيف
      try {
        await updateCategory({ id: selectedCategory._id, data: validationResult.data });
        toast.success("Category updated successfully");
      } catch (error) {
        toast.error("Failed to update category");
      }
    } else {
      // إضافة تصنيف جديد
      try {
        await createCategory({ data: validationResult.data });
        toast.success("Category created successfully");
      } catch (error) {
        toast.error("Failed to create category");
      }
    }
    setNewCategory({ catTitle: "", catDesc: "" });
    setIsEditing(false);
    setSelectedCategory(null);
    refetch();
  };

  const handleEdit = (category: any) => {
    setNewCategory({ catTitle: category.catTitle, catDesc: category.catDesc });
    setSelectedCategory(category);
    setIsEditing(true);
  };

  const handleDeleteClick = (category: any) => {
    setSelectedCategory(category);
    setOpenModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (selectedCategory) {
      try {
        await deleteCategory(selectedCategory._id);
        toast.success("Category deleted successfully");
      } catch (error) {
        toast.error("Failed to delete category");
      }
      setOpenModal(false);
      refetch();
      setSelectedCategory(null);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setNewCategory({ ...newCategory, [e.target.name]: e.target.value });
  };

  if (categoriesLoading) return <div>Loading...</div>;

  return (
    <div className="flex justify-center items-start min-h-screen p-4 mt-4 gap-3 flex-col">
      <div className="w-full text-center mb-4">
        <h2 className="text-3xl font-semibold">Manage Categories ({categories?.length})</h2>
      </div>

      <div className="flex w-full gap-4">
        <div className="w-3/4 bg-white p-4 shadow-lg rounded-lg">
          <table className="w-full text-left border-collapse border border-slate-300">
            <thead className="bg-slate-200">
              <tr>
                <th className="border border-slate-300 p-2">Id</th>
                <th className="border border-slate-300 p-2">Category Title</th>
                <th className="border border-slate-300 p-2">Category Description</th>
                <th className="border border-slate-300 p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories?.map((category: any, index: number) => (
                <tr key={index}>
                  <td className="border p-2">{index + 1}</td>
                  <td className="border p-2">{category.catTitle}</td>
                  <td className="border p-2">{category.catDesc}</td>
                  <td className="border p-2">
                    <button
                      className="text-blue-600 hover:text-blue-800 mr-4"
                      onClick={() => handleEdit(category)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-red-600 hover:text-red-800"
                      onClick={() => handleDeleteClick(category)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="w-1/3 bg-slate-300 shadow-lg border border-slate-200 p-4 rounded-lg">
          <form
            method="POST"
            onSubmit={(e) => {
              e.preventDefault();
              handleCategoryCreateOrUpdate();
            }}
          >
            <div className="mb-2">
              <label htmlFor="catTitle" className="block text-sm font-semibold">
                Category Title
              </label>
              <input
                type="text"
                id="catTitle"
                name="catTitle"
                value={newCategory.catTitle}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded"
              />
            </div>
            <div className="mb-2">
              <label htmlFor="catDesc" className="block text-sm font-semibold">
                Category Description
              </label>
              <textarea
                id="catDesc"
                name="catDesc"
                rows={4}
                value={newCategory.catDesc}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-500 text-white py-2 px-4 rounded hover:bg-emerald-700"
            >
              {isEditing ? "Update Category" : "Create Category"}
            </button>
          </form>
        </div>
      </div>

      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold mb-4">
            Are you sure you want to delete this category?
          </h3>
          <div className="flex justify-between">
            <Button variant="outlined" onClick={() => setOpenModal(false)}>
              Cancel
            </Button>
            <Button variant="contained" color="error" onClick={handleDeleteConfirm}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ManageCategories;
