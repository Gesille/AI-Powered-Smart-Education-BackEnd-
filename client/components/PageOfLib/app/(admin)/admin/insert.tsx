/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useCreateBookMutation } from '@/redux/features/Book/bookApi';
import { useGetCategoriesQuery } from '@/redux/features/category/categoryApi';
import { useHandleNewNotificationMutation } from '@/redux/features/notification/notificationApi';
import Link from 'next/link';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import socketIO from 'socket.io-client';
import z from 'zod';

const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || ''; 
const socketId = socketIO(ENDPOINT, { transports: ['websocket'] });

// تعريف مخطط Zod للتحقق من صحة بيانات الكتاب
const bookSchema = z.object({
  title: z.string()
    .min(1, 'Title is required')
    .max(100, 'Title must be less than 100 characters'),
  author: z.string().min(1, 'Author is required'),
  description: z.string().min(1, 'Description is required'),
  category: z.string().min(1, 'Category is required'),
  price: z.number().min(1, 'Price must be greater than 0'),
  discountPrice: z.number().optional(),
  coverImage: z.string().optional(),
  chapters: z.array(z.object({
    title: z.string().min(1, 'Chapter title is required'),
    content: z.string().min(1, 'Chapter content is required'),
  })).optional(),
});

const InsertBook = () => {
  const [createBook, { isLoading }] = useCreateBookMutation();
  const [handleNewNotification] = useHandleNewNotificationMutation();
  const { data: categories = [], isLoading: isCategoriesLoading } = useGetCategoriesQuery({});
  
  const [newBook, setNewBook] = useState<{
    title: string;
    author: string;
    description: string;
    category: string;
    price: number;
    discountPrice: number;
    coverImage: string;
    chapters: { title: string; content: string }[];
  }>({
    title: '',
    author: '',
    description: '',
    category: '',
    price: 0,
    discountPrice: 0,
    coverImage: '',
    chapters: [], // إضافة حقل الفصول
  });

  const [chapterTitle, setChapterTitle] = useState('');
  const [chapterContent, setChapterContent] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setNewBook({
      ...newBook,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      if (file.size > 5 * 1024 * 1024) {
        toast.error('File is too large. Maximum size is 5MB.');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Image = reader.result as string;
        setNewBook({
          ...newBook,
          coverImage: base64Image,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddChapter = () => {
    if (chapterTitle.trim() && chapterContent.trim()) {
      setNewBook((prev) => ({
        ...prev,
        chapters: [...prev.chapters, { title: chapterTitle, content: chapterContent }],
      }));
      setChapterTitle('');
      setChapterContent('');
    } else {
      toast.error('Both chapter title and content are required.');
    }
  };

  const handleBookCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationResult = bookSchema.safeParse({
      ...newBook,
      price: Number(newBook.price),
      discountPrice: Number(newBook.discountPrice),
    });

    if (!validationResult.success) {
      let errorMsg = '';
      validationResult.error.issues.forEach((issue) => {
        errorMsg += `${issue.path[0]}: ${issue.message}\n`;
      });
      toast.error(errorMsg);
      return;
    }

    try {
      // const verificationResponse = await handleNewNotification(newBook).unwrap();

      // if (!verificationResponse.isValid) {
      //   toast.error('Content flagged as inappropriate. Book not added.');
      //   return;
      // }
      if (!isLoading) {
        await createBook(newBook).unwrap();
        toast.success('Book inserted successfully!');

        socketId.emit('newBookAdded', {
          title: newBook.title,
          author: newBook.author,
          createdAt: new Date().toISOString(),
        });

        setNewBook({
          title: '',
          author: '',
          description: '',
          category: '',
          price: 0,
          discountPrice: 0,
          coverImage: '',
          chapters: [],
        });
      }
    } catch (error: any) {
      toast.error('Failed to insert book. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-6">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-2xl p-8 animate-fade-in-up">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Add a New Book</h2>
          <p className="text-sm text-gray-600">Fill in the details below to create a new book entry.</p>
        </div>
        <form onSubmit={handleBookCreate} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">Book Title</label>
              <input
                type="text"
                id="title"
                name="title"
                value={newBook.title}
                onChange={handleChange}
                className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
            <div>
              <label htmlFor="author" className="block text-sm font-medium text-gray-700">Author</label>
              <input
                type="text"
                id="author"
                name="author"
                value={newBook.author}
                onChange={handleChange}
                className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
              <select
                id="category"
                name="category"
                value={newBook.category}
                onChange={handleChange}
                className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
                required
              >
                <option value="">Select a Category</option>
                {isCategoriesLoading ? (
                  <option>Loading categories...</option>
                ) : (
                  categories.map((cat: any) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.catTitle}
                    </option>
                  ))
                )}
              </select>
            </div>
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price</label>
              <input
                type="number"
                id="price"
                name="price"
                value={newBook.price}
                onChange={handleChange}
                className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
            <div>
              <label htmlFor="discountPrice" className="block text-sm font-medium text-gray-700">Discount Price</label>
              <input
                type="number"
                id="discountPrice"
                name="discountPrice"
                value={newBook.discountPrice}
                onChange={handleChange}
                className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              id="description"
              name="description"
              rows={3}
              value={newBook.description}
              onChange={handleChange}
              className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            ></textarea>
          </div>

          {/* إضافة حقل الفصل */}
          <div>
            <label htmlFor="chapterTitle" className="block text-sm font-medium text-gray-700">Chapter Title</label>
            <input
              type="text"
              id="chapterTitle"
              value={chapterTitle}
              onChange={(e) => setChapterTitle(e.target.value)}
              className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
            />
            <label htmlFor="chapterContent" className="block text-sm font-medium text-gray-700 mt-2">Chapter Content</label>
            <textarea
              id="chapterContent"
              value={chapterContent}
              onChange={(e) => setChapterContent(e.target.value)}
              className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
              rows={3}
            ></textarea>
            <button
              type="button"
              onClick={handleAddChapter}
              className="mt-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
            >
              Add Chapter
            </button>
            <ul className="mt-2">
              {newBook.chapters.map((chapter, index) => (
                <li key={index} className="text-sm text-gray-600">
                  <strong>{chapter.title}: </strong>{chapter.content}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <label htmlFor="coverImage" className="block text-sm font-medium text-gray-700">Cover Image</label>
            <input
              type="file"
              id="coverImage"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full p-2 text-sm border border-gray-300 rounded-lg"
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
          >
            {isLoading ? 'Inserting...' : 'Insert Book'}
          </button>
        </form>
        <div className="mt-4 text-center">
          <Link href="/manageBooks" className="text-blue-500 hover:underline text-sm">
            Back to Manage Books
          </Link>
        </div>
      </div>
    </div>
  );
};

export default InsertBook;