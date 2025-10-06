import { useGetPostsQuery } from "@/redux/features/post/postApi";
import PostListItem from "./PostListItem";
import InfiniteScroll from "react-infinite-scroll-component";
import { useRouter } from "next/router";

// تعريف الأنواع
interface Post {
  _id: string;
  title: string;
  slug: string;
  category: string;
  img?: string;
  createdAt: string;
  user: {
    name: string;
  };
  desc?: string;
}

const PostList = () => {
  const router = useRouter();

  // استخراج معلمات البحث من الـ URL
  const searchParamsObj = router.query;

  const page = parseInt(searchParamsObj.page as string || "1", 10);
  const limit = parseInt(searchParamsObj.limit as string || "10", 10);

  const {
    data: postsData,
    error,
    isLoading,
    isFetching,
  } = useGetPostsQuery({
    page,
    limit,
    cat: searchParamsObj.cat as string,
    author: searchParamsObj.author as string,
    search: searchParamsObj.search as string,
    sort: searchParamsObj.sort as string,
    featured: searchParamsObj.featured === "true",
  });

  if (isLoading || isFetching) return <p>Loading...</p>;

  if (error) {
    console.error(error);
    return <p>Something went wrong!</p>;
  }

  const allPosts = postsData?.posts || [];
  const hasMore = postsData?.hasMore || false;

  return (
    <InfiniteScroll
      dataLength={allPosts.length}
      next={() => {
        const newPage = page + 1;
        router.push(
          {
            pathname: router.pathname,
            query: { ...searchParamsObj, page: newPage },
          },
          undefined,
          { shallow: true } // لمنع إعادة تحميل الصفحة بالكامل
        );
      }}
      hasMore={hasMore}
      loader={<h4>Loading more posts...</h4>}
      endMessage={
        <p>
          <b>All posts loaded!</b>
        </p>
      }
    >
      {allPosts.map((post: Post) => (
        <PostListItem key={post._id} post={post} />
      ))}
    </InfiniteScroll>
  );
};

export default PostList;
