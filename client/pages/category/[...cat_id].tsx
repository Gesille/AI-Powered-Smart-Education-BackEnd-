/* eslint-disable @next/next/no-img-element */
import { useGetCategoriesQuery } from "@/redux/features/category/categoryApi";
import { useGetBooksQuery } from "@/redux/features/Book/bookApi";
import Link from "next/link";
import { useRouter } from "next/router"; // استيراد useRouter

// تعريف نوع التصنيف
type Category = {
  _id: string;
  catTitle: string;
  catDesc: string;
};

// تعريف نوع الكتاب
type Book = {
  _id: string;
  title: string;
  author: string;
  price: number;
  coverImage: string;
  discountPrice?: number;
  category?: {
    catTitle: string;
  };
};

export default function Home() {
  const router = useRouter();
  const { cat_id } = router.query; // استخراج cat_id من query

  // جلب التصنيفات
  const { data: callingCategory, error: categoryError, isLoading: categoryLoading } = useGetCategoriesQuery({});

  // جلب الكتب بناءً على cat_id إذا كان موجودًا
  const { data: books, error: booksError, isLoading: booksLoading } = useGetBooksQuery(
    { categoryId: cat_id } // تمرير cat_id إلى API
  );

  if (categoryLoading || booksLoading) return <div>Loading...</div>;
  if (categoryError || booksError) return <div>Error fetching data</div>;

  return (
    <>
      {/* فيديو الخلفية أو جزء البحث */}
      <div className="relative flex flex-1 h-[600px] justify-center items-center">
        <video autoPlay loop muted className="absolute inset-0 w-full h-full object-cover">
          <source src="/video/846-140823862_small.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="relative z-10 w-1/2 flex flex-col gap-2">
          <h1 className="text-white text-2xl font-serif">Find your favorite Books</h1>
          <input type="search" className="border px-4 py-3 rounded-md" placeholder="Search by title, author, category etc..." />
          <input type="submit" className="bg-white text-black rounded px-3 py-2 hover:bg-white self-center" value="Search Book" />
        </div>

        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      {/* عرض التصنيفات */}
      <div className="px-[10%] mt-20">
        <div className="flex flex-1 gap-3">
          {callingCategory?.map((cat: Category, i: number) => (
            <Link key={i} href={`/category/${cat._id}`} className="bg-white border px-2 py-1 rounded-full text-lg border-slate-400 hover:bg-orange-600 capitalize">
              {cat.catTitle}
            </Link>
          ))}
        </div>

        <div className="flex-1 flex mt-5">
          <h1 className="text-slate-600 font-sans">Latest Books ({books?.length || 0})</h1>
        </div>

        {/* عرض الكتب */}
        <div className="grid grid-cols-4 gap-4 justify-center mt-10">
          {books?.map((book: Book, i: number) => (
            <div key={i} className="flex-1 border p-3 rounded-lg shadow-lg border-slate-400 w-[220px]">
              <div className="w-full h-[220px] overflow-hidden rounded-md">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  width={220}
                  height={0}
                  style={{ objectFit: "cover" }}
                  className="w-full h-full"
                />
              </div>

              <div className="flex flex-col gap-2 p-3">
                <a href="#">
                  <h2 className="text-lg font-semibold capitalize truncate">{book.title.toLocaleLowerCase()}</h2>
                  <h6 className="text-sm font-light text-blue-800">Author: {book.author}</h6>
                </a>
                <span className="text-xl font-bold text-gray-900">${book.discountPrice}</span>
                <span className="text-sm font-light text-slate-900">
                  MRP: <del>${book.price}</del>
                </span>
              </div>

              <a
                href={`/page_of_lib/${book._id}`}
                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg 
                text-sm px-5 py-2 text-center w-full block"
              >
                Know More
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
