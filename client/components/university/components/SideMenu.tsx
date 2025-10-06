import { useRouter } from "next/router";
import Search from "./Search";
import { useGetPostFilterQuery } from "@/redux/features/post/postApi";

interface Post {
  _id: string;
  title: string;
  description: string;
  img: string;
  category: string;
}

const SideMenu = () => {
  const router = useRouter();
  const { query } = router;

  // استخدام الـ query لاستعلام الفلاتر من API
  const { data, isLoading } = useGetPostFilterQuery({
    page: parseInt(query.page as string) || 1,
    limit: parseInt(query.limit as string) || 10,
    cat: query.cat,
    author: query.author,
    search: query.search,
    sort: query.sort,
    featured: query.featured,
  });

  const handleFilterUpdate = (filterType: "sort" | "cat", value: string) => {
    const newQuery = { ...query, [filterType]: value };
    router.push({
      pathname: router.pathname,
      query: newQuery,
    });
  };

  return (
    <div className="px-4 h-max sticky top-8">
      <h1 className="mb-4 text-sm font-medium">Search</h1>
      <Search />

      <h1 className="mt-8 mb-4 text-sm font-medium">Filter</h1>
      <div className="flex flex-col gap-2 text-sm">
        {["newest", "popular", "trending", "oldest"].map((sortOption) => (
          <label
            key={sortOption}
            htmlFor={sortOption}
            className="flex items-center gap-2 cursor-pointer"
          >
            <input
              type="radio"
              name="sort"
              id={sortOption}
              value={sortOption}
              onChange={() => handleFilterUpdate("sort", sortOption)}
              className="appearance-none w-4 h-4 border-[1.5px] border-blue-800 cursor-pointer rounded-sm bg-white checked:bg-blue-800"
              checked={query.sort === sortOption}
            />
            {sortOption.charAt(0).toUpperCase() + sortOption.slice(1)}
          </label>
        ))}
      </div>

      <h1 className="mt-8 mb-4 text-sm font-medium">Categories</h1>
      <div className="flex flex-col gap-2 text-sm">
        {["All Post", "Colleges", "Further Information", "University", "Social Service", "Important Links"].map(
          (category) => (
            <span
              key={category}
              className={`underline cursor-pointer ${query.cat === category ? "text-blue-800 font-semibold" : ""}`}
              onClick={() => handleFilterUpdate("cat", category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </span>
          )
        )}
      </div>
<br />
      {/* عرض البيانات بعد الفلترة */}
      {isLoading && <div>Loading...</div>}
      {/* {error && <div>Error: {error.message}</div>} */}
      {data && data.posts.length === 0 && <div>No posts found.</div>}
      {data && data.posts.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.posts.map((post: Post) => (
            <div key={post._id} className="bg-white shadow-lg rounded-lg overflow-hidden">
              <img
                src={post.img}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-800 truncate">{post.title}</h2>
                <p className="text-sm text-gray-600 mt-2">{post.description}</p>
                <div className="mt-4">
                  <span className="text-xs text-gray-500">{post.category}</span>
                </div>
                <a
                  href={`/post/${post._id}`}
                  className="text-blue-600 text-xs font-semibold mt-2 block"
                >
                  Read more
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SideMenu;
