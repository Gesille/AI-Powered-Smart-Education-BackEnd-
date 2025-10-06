import { useState } from "react";
import PostList from "../components/PostList";
import { useRouter } from "next/router";

import Search from "../components/Search";


const PostListPage: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
const router = useRouter();

  const { query } = router;
 
    const handleFilterUpdate = (filterType: "sort" | "cat", value: string) => {
      const newQuery = { ...query, [filterType]: value };
      router.push({
        pathname: router.pathname,
        query: newQuery,
      });
    };
  return (
    <div className="">
      <h1 className="mb-8 text-2xl">Development Blog</h1>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="bg-blue-800 text-sm text-white px-4 py-2 rounded-2xl mb-4 md:hidden"
      >
        {open ? "Close" : "Filter or Search"}
      </button>
      <div className="flex flex-col-reverse gap-8 md:flex-row justify-between">
        <div className="">
          <PostList />
        </div>
        <div className={`${open ? "block" : "hidden"} md:block`}>
        <div className="px-4 h-max sticky top-8">
      <h1 className="mb-4 text-sm font-medium">Search</h1>
      <Search />

     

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
      
      
      
    </div>
        </div>
      </div>
    </div>
  );
};

export default PostListPage;
