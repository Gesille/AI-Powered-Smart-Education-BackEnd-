/* eslint-disable @typescript-eslint/no-explicit-any */
import { useGetBooksQuery } from "@/redux/features/Book/bookApi";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Editor } from "reactjs-editor";

const ReadBook = () => {
  const router = useRouter();
  const { bookid } = router.query;

  const { data: books, isLoading, error } = useGetBooksQuery({});
  const [book, setBook] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [chapterContents, setChapterContents] = useState<string[]>([]);

  useEffect(() => {
    if (!isLoading && books) {
      const currentBook = books.find((b: any) => b._id === bookid);
      if (currentBook) {
        setBook(currentBook);
        const savedContents = currentBook.chapters.map((chapter: any, index: number) => {
          const savedContent = localStorage.getItem(`chapter-${index}`);
          return savedContent ? savedContent : chapter.content;
        });
        setChapterContents(savedContents);
      } else {
        toast.error("Book not found");
      }
    }
  }, [books, isLoading, bookid]);

  const handleSave = () => {
    chapterContents.forEach((content, index) => {
      localStorage.setItem(`chapter-${index}`, content); // حفظ المحتوى في localStorage
      console.log(`Saved chapter ${index}:`, content); // سجل المحتوى المحفوظ
    });
    toast.success("Chapters saved locally!");
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading book data</div>;
  if (!book) return <div>Book not found</div>;

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-pink-400 text-white py-4 px-6 flex justify-between items-center shadow-md">
        <div>
          <h1 className="text-3xl font-bold">{book.title}</h1>
          <p className="text-sm text-gray-200">Author: {book.author}</p>
        </div>
        <button
          onClick={handleSave}
          className="bg-white text-pink-400 font-semibold py-2 px-4 rounded shadow hover:bg-gray-200"
        >
          Save
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-1/4 bg-gray-100 border-r shadow-md overflow-y-auto p-5">
          <h2 className="text-xl font-semibold mb-5 text-gray-800">Chapters</h2>
          <input
            type="text"
            placeholder="Search chapters..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="mb-4 p-2 border rounded w-full"
          />
          <ul className="space-y-3">
            {book.chapters
              .filter((chapter: any) =>
                chapter.title.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((chapter: any, index: number) => (
                <li
                  key={index}
                  className="cursor-pointer p-3 rounded-lg bg-white text-gray-800 hover:bg-blue-100"
                  onClick={() => {
                    const chapterElement = document.getElementById(
                      `chapter-${index}`
                    );
                    if (chapterElement) {
                      chapterElement.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  {chapter.title}
                </li>
              ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-10">
          {book.chapters.map((chapter: any, index: number) => (
            <div key={index} id={`chapter-${index}`} className="mb-10">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                {chapter.title}
              </h2>
              <Editor
                htmlContent={`<div style="font-size: 20px; line-height: 1.6;">${chapterContents[
                  index
                ].replace(/\n/g, "<br />")}</div>`}
                style={{
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                  padding: "20px",
                  boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
                  marginBottom: "20px",
                  backgroundColor: "#fff",
                }}
                onChange={(content: any) => {
                  const updatedContents = [...chapterContents];
                  updatedContents[index] = content;
                  setChapterContents(updatedContents);
                }}
              />
            </div>
          ))}
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-indigo-700 text-white text-center py-3">
        <p className="text-sm">© 2024 Book Reader - All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default ReadBook;