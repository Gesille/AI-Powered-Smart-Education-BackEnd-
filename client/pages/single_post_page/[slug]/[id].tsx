/* eslint-disable @next/next/no-img-element */
import React from "react";
import { format } from "timeago.js";
import { useGetPostBySlugQuery } from "@/redux/features/post/postApi";
import { useRouter } from "next/router";
import SideMenu from "@/components/university/components/SideMenu";
import Comments from "@/components/university/components/Comments";

const PostDetails = () => {
  const router = useRouter();
  const {slug } = router.query;
  const { data: post, isLoading, error } = useGetPostBySlugQuery(slug);

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Loading...
      </div>
    );
  if (error || !post)
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold text-red-500">
        Post not found or something went wrong!
      </div>
    );

  return (
    <div className="container mx-auto p-6 lg:p-12">
      {/* القسم الرئيسي */}
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-3/5 space-y-6">
          {/* عنوان المنشور */}
          <h1 className="text-2xl md:text-4xl xl:text-5xl font-bold text-gray-800">
            {post.title}
          </h1>
          {/* معلومات الكاتب والتصنيف */}
          <div className="flex flex-wrap items-center gap-3 text-gray-500 text-sm">
            <span>Written by</span>
            <span className="text-blue-600 font-medium">{post.user?.name || "Giselle Geroges"}</span>
            <span>|</span>
            <span>Category:</span>
            <span className="text-blue-600 font-medium">{post.category}</span>
            <span>|</span>
            <span>{format(post.createdAt)}</span>
          </div>
          {/* وصف المنشور */}
          <p className="text-gray-600 leading-relaxed">{post.desc}</p>
        </div>
        {/* صورة المنشور */}
        {post.img && (
          <div className="lg:w-2/5">
            <img
              src={post.img}
              alt={post.title}
              className="rounded-lg object-cover w-full shadow-lg"
            />
          </div>
        )}
      </div>

      {/* المحتوى الإضافي */}
      <div className="mt-16 flex flex-col md:flex-row gap-16">
        {/* النص الرئيسي */}
        <div className="lg:w-3/4 space-y-6 text-justify text-gray-700 leading-loose">
          {/* نص المحتوى */}
          <div
            className="prose max-w-full"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>

     <SideMenu />
      </div>
      <Comments postId={post._id} />
    </div>
  );
};

export default PostDetails;
