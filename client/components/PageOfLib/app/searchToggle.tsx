/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { useGetCategoriesQuery } from "@/redux/features/category/categoryApi";
import { useGetBooksQuery } from "@/redux/features/Book/bookApi"; // استيراد useGetBooksQuery

type Category = {
  _id: string;
  catTitle: string;
  catDesc: string;
};

type Book = {
  _id: string;
  title: string;
  author: string;
  price: number;
  coverImage: {
    url: string;
  };
  discountPrice?: number;
  category?: {
    catTitle: string;
  };
};

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null); // الحالة لتخزين التصنيف المحدد
  const [searchQuery, setSearchQuery] = useState<string>(""); // حالة لتخزين النص المدخل في مربع البحث
  const { data: callingCategory, error: categoryError, isLoading: categoryLoading } = useGetCategoriesQuery({});
  const { data: books, error: booksError, isLoading: booksLoading } = useGetBooksQuery({ categoryId: selectedCategory });

  if (categoryLoading || booksLoading) return <div>Loading...</div>;
  if (categoryError || booksError) return <div>Error fetching data</div>;

  // تصفية الكتب بناءً على التصنيف المحدد والنص المدخل في مربع البحث
  const filteredBooks = books?.filter((book: Book) => {
    const matchesCategory = selectedCategory ? book.category?.catTitle === selectedCategory : true;
    const matchesSearchQuery = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (book.category?.catTitle?.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearchQuery;
  });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = () => {
    // هنا يمكن إضافة أي منطق خاص عند الضغط على زر البحث (مثل إرسال استعلام إلى API إذا كنت تستخدم ذلك)
  };

  return (
    <>
      <div className="relative flex flex-1 h-[600px] justify-center items-center">
        {/* فيديو الخلفية */}
        <video
          autoPlay
          loop
          muted
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/video/846-140823862_small.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* المحتوى الأمامي */}
        <div className="relative z-10 w-1/2 flex flex-col gap-2">
          <h1 className="text-white text-2xl font-serif">Find your favorite Books</h1>
          <input
            type="search"
            className="border px-4 py-3 rounded-md"
            placeholder="Search by title, author, category etc..."
            value={searchQuery}
            onChange={handleSearchChange} // تحديث النص المدخل
          />
          <button
            type="button"
            onClick={handleSearchSubmit} // منطق البحث عند الضغط على الزر
            className="bg-white text-black rounded px-3 py-2 hover:bg-white self-center"
          > 
            Search Book
          </button>
        </div>

        {/* تغطية داكنة لإبراز النصوص */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      <div className="px-[10%] mt-20">
        {/* عرض التصنيفات */}
        <div className="flex flex-1 gap-3">
          <button
            onClick={() => setSelectedCategory(null)} // عرض كل الكتب عند عدم تحديد تصنيف
            className={`bg-white border px-2 py-1 rounded-full text-lg border-slate-400 hover:bg-orange-600 capitalize ${!selectedCategory ? "bg-orange-600 text-green" : ""}`}
          >
            All
          </button>
          {callingCategory?.map((cat: Category, i: number) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(cat.catTitle)} // تحديث التصنيف المحدد
              className={`bg-white border px-2 py-1 rounded-full text-lg border-slate-400 hover:bg-orange-600 capitalize ${selectedCategory === cat.catTitle ? "bg-orange-600 text-green" : ""}`}
            >
              {cat.catTitle}
            </button>
          ))}
        </div>

        <div className="flex-1 flex mt-5">
          <h1 className="text-slate-600 font-sans">
            {selectedCategory ? `Books in ${selectedCategory}` : "Latest Books"} ({filteredBooks?.length || 0})
          </h1>
        </div>

        {/* عرض الكتب */}
        <div className="w-full mt-10">
          <div className="flex overflow-x-auto space-x-5 p-4 scrollbar-hide">
            {filteredBooks?.map((book: Book, i: number) => (
              <div
                key={i}
                className="flex-none border p-3 rounded-lg shadow-lg border-slate-400 w-[220px]"
              >
                <div className="w-full h-[220px] overflow-hidden rounded-md">
                  <img
                    src={book.coverImage.url}
                    alt={book.title}
                    width={220}
                    height={220}
                    style={{ objectFit: "cover" }}
                    className="w-full h-full"
                  />
                </div>

                <div className="flex flex-col gap-2 p-3">
                  <a href="#">
                    <h2 className="text-lg font-semibold capitalize truncate">
                      {book.title.toLocaleLowerCase()}
                    </h2>
                    <h6 className="text-sm font-light text-blue-800">
                      Author: {book.author}
                    </h6>
                  </a>
                  <span className="text-xl font-bold text-gray-900">
                    ${book.discountPrice || book.price}
                  </span>
                  <span className="text-sm font-light text-slate-900">
                    MRP: <del>${book.price}</del>
                  </span>
                </div>

                <a
                  href={`/page_of_lib/${book._id}`}
                  className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2 text-center w-full block"
                >
                  Know More
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* أنماط CSS لإخفاء شريط التمرير */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none; /* لإخفاء شريط التمرير في المتصفحات التي تدعم WebKit */
        }

        .scrollbar-hide {
          -ms-overflow-style: none; /* لإخفاء شريط التمرير في Internet Explorer و Edge */
          scrollbar-width: none; /* لإخفاء شريط التمرير في Firefox */
        }
      `}</style>
    </>
  );
}