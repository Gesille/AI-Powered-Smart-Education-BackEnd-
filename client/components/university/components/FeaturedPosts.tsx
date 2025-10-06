/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { format } from "timeago.js";
import { useFeaturePostMutation, useGetPostsQuery } from "@/redux/features/post/postApi";

// تعريف واجهة المنشور
interface Post {
  _id: string;
  title: string;
  slug: string;
  img?: string;
  category: string;
  createdAt: string;
  isFeatured: boolean;
}

// مكون FeaturedPosts لعرض المنشورات المميزة
const FeaturedPosts = () => {
  // استخدام useGetPostsQuery من Redux لجلب المنشورات المميزة
  const { data, isLoading, error } = useGetPostsQuery({
    featured: true,
    limit: 4,
    sort: "newest",
  });

  // استخدام useFeaturePostMutation لتحديد منشور كمميز عند النقر
  const [featurePost] = useFeaturePostMutation();

  // حالة محلية لتخزين المنشورات
  const [localPosts, setLocalPosts] = useState<Post[]>([]);

  // تحديث حالة المنشورات عند جلب البيانات
  useEffect(() => {
    if (data?.posts) {
      setLocalPosts(data.posts as Post[]);
    }
  }, [data]);

  // التعامل مع الأخطاء أثناء عملية جلب البيانات
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Something went wrong!</div>;

  if (!localPosts || localPosts.length === 0) {
    return <div>No featured posts available</div>;
  }

  // وظيفة لتحديد منشور كمميز أو إزالة التمييز
  const handleFeaturePost = async (postId: string) => {
    const updatedPosts = localPosts.map((post) => {
      if (post._id === postId) {
        return { ...post, isFeatured: !post.isFeatured };
      }
      return post;
    });

    setLocalPosts(updatedPosts); 

    try {
      await featurePost(postId); // إرسال postId كقيمة مباشرة

    
    } catch (error: any) {
      alert("Failed to feature/unfeature post!");
    }
  };

  return (
    <div className="mt-8 flex flex-col lg:flex-row gap-8">
      {/* المنشور الأول */}
      <div className="w-full lg:w-1/2 flex flex-col gap-4">
        {localPosts[0].img && (
          <Image
            src={localPosts[0].img}
            alt={localPosts[0].title}
            className="rounded-3xl object-cover"
            width={895}
            height={500}
          />
        )}
        <div className="flex items-center gap-4">
          <h1 className="font-semibold lg:text-lg">01.</h1>
          <Link href="#" className="text-blue-800 lg:text-lg">
            {localPosts[0].category}
          </Link>
          <span className="text-gray-500">{format(localPosts[0].createdAt)}</span>
        </div>
        <Link href={`/single_post_page/${localPosts[0].slug}/${localPosts[0]._id}`}>
          <h2 className="text-xl lg:text-3xl font-semibold lg:font-bold">
            {localPosts[0].title}
          </h2>
        </Link>
        {/* زر القلب للتفاعل مع المنشور */}
        <div className="flex items-center gap-4 mt-4">
      <button
        onClick={() => handleFeaturePost(localPosts[0]._id)}
        className={`text-3xl transition-colors ${
          localPosts[0].isFeatured ? "text-red-600" : "text-gray-400"
        }`}
      >
        {localPosts[0].isFeatured ? "❤️" : "🤍"}
      </button>
    </div>
      </div>

      {/* باقي المنشورات */}
      <div className="w-full lg:w-1/2 flex flex-col gap-4">
        {localPosts.slice(1).map((post: Post, index: number) => (
          <div key={post._id} className="lg:h-1/3 flex justify-between gap-4">
            {post.img && (
              <div className="w-1/3 aspect-video">
                <Image
                  src={post.img}
                  alt={post.title}
                  className="rounded-3xl object-cover w-full h-full"
                  width={298}
                  height={168}
                />
              </div>
            )}
            <div className="w-2/3">
              <div className="flex items-center gap-4 text-sm lg:text-base mb-4">
                <h1 className="font-semibold">{`0${index + 2}.`}</h1>
                <Link href="#" className="text-blue-800">
                  {post.category}
                </Link>
                <span className="text-gray-500 text-sm">
                  {format(post.createdAt)}
                </span>
              </div>
              <Link href={`/single_post_page/${post.slug}/${post._id}`}>
                <h3 className="text-base sm:text-lg md:text-2xl lg:text-xl xl:text-2xl font-medium">
                  {post.title}
                </h3>
              </Link>
              {/* زر القلب للتفاعل مع المنشور */}
              <button
                onClick={() => handleFeaturePost(post._id)}
                className={`mt-4 text-3xl transition-colors ${
                  post.isFeatured ? "text-red-600" : "text-gray-400"
                }`}
              >
                {post.isFeatured ? "❤️" : "🤍"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedPosts;

