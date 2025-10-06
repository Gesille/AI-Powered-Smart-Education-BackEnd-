/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
"use client";
import React, { useState, useEffect } from "react";
import {
  useGetBooksQuery,
  useDeleteBookMutation,
  useUpdateBookMutation,
} from "@/redux/features/Book/bookApi";
import Link from "next/link";
import { Modal, Button } from "@mui/material";
import toast from "react-hot-toast";

type Props = {};

const ManageBooks = (props: Props) => {
  const { data: books, isLoading: booksLoading, refetch } = useGetBooksQuery({});
  const [deleteBook] = useDeleteBookMutation();
  const [updateBook] = useUpdateBookMutation();

  const [openModal, setOpenModal] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchField, setSearchField] = useState("title");

  useEffect(() => {
    refetch();
  }, [refetch]);

  if (booksLoading) return <div>Loading...</div>;

  const filteredBooks = books?.filter((book: any) => {
    if (searchField === "title") {
      return book.title.toLowerCase().includes(searchTerm.toLowerCase());
    } else if (searchField === "author") {
      return book.author.toLowerCase().includes(searchTerm.toLowerCase());
    } else if (searchField === "category") {
      return book.category?.catTitle
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());
    } else if (searchField === "price") {
      return book.price.toString().includes(searchTerm);
    }
    return true;
  });

  const handleDeleteClick = (book: any) => {
    setBookToDelete(book);
    setOpenModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (bookToDelete) {
      try {
        await deleteBook(bookToDelete._id);
        setOpenModal(false);
        refetch();
        toast.success("Book deleted successfully!");
      } catch (error) {
        toast.error("Failed to delete book.");
      }
    }
  };

  const handleFileChange = async (e: any, bookId: string) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          await updateBook({
            id: bookId,
            updatedBook: { coverImage: reader.result },
          });
          toast.success("Cover image updated successfully!");
          refetch();
        } catch {
          toast.error("Failed to update cover image.");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 mt-4 gap-6">
      {/* Header with search */}
      <div className="w-full flex justify-between items-center mb-4">
        <h2 className="text-3xl font-semibold">
          Manage Books ({filteredBooks?.length || 0})
        </h2>
        <div className="flex items-center gap-4">
          <select
            className="border rounded p-2"
            value={searchField}
            onChange={(e) => setSearchField(e.target.value)}
          >
            <option value="title">Search by Title</option>
            <option value="author">Search by Author</option>
            <option value="category">Search by Category</option>
            <option value="price">Search by Price</option>
          </select>

          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border p-2 rounded"
          />
          <Link
            href="/insertbook"
            className="bg-teal-600 hover:bg-teal-800 text-white px-4 py-2 rounded"
          >
            Add Book
          </Link>
        </div>
      </div>

      {/* Book Table */}
      <div className="w-full bg-white p-4 shadow-lg rounded-lg overflow-x-auto">
        <table className="min-w-full text-left border-collapse border border-slate-300">
          <thead className="bg-slate-200">
            <tr>
              <th className="border p-2">#</th>
              <th className="border p-2">Title</th>
              <th className="border p-2">Author</th>
              <th className="border p-2">Price</th>
              <th className="border p-2">Category</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Cover Image</th>
              <th className="border p-2">Chapters</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks?.map((book: any, index: number) => (
              <tr key={index} className="hover:bg-gray-100">
                <td className="border p-2 text-center">{index + 1}</td>
                <td className="border p-2">{book.title}</td>
                <td className="border p-2">{book.author}</td>
                <td className="border p-2">${book.price}</td>
                <td className="border p-2">
                  {book.category?.catTitle || "N/A"}
                </td>
                <td className="border p-2 text-center">
                  {book.status ? "Available" : "Unavailable"}
                </td>
                <td className="border p-2 text-center">
                  <img
                    src={book.coverImage.url || "/default-cover.jpg"}
                    alt="Cover"
                    className="object-cover w-16 h-16 mx-auto"
                  />
                 
                </td>
                <td className="border p-2 text-center">
                  {book.chapters.length || 0} {/* عرض عدد الفصول */}
                </td>
                <td className="border p-2 text-center">
                  <button
                    className="text-red-600 hover:text-red-800"
                    onClick={() => handleDeleteClick(book)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for delete confirmation */}
      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        aria-labelledby="delete-book-modal"
        aria-describedby="delete-book-description"
      >
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[400px] bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold">
            Are you sure you want to delete this book?
          </h3>
          <div className="mt-4 flex justify-between">
            <Button
              variant="outlined"
              onClick={() => setOpenModal(false)}
              color="secondary"
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleDeleteConfirm}
              color="error"
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ManageBooks;