/* eslint-disable @next/next/no-img-element */
import React from "react";
import { format } from "timeago.js";

// تعريف الأنواع
interface Post {
  _id: string;
  title: string;
  slug: string;
  category: string;
  img?: string;
  createdAt: string;
  user: {
    name?: string;
  };
  desc?: string;
}

interface PostListItemProps {
  post: Post;
}

const PostListItem: React.FC<PostListItemProps> = ({ post }) => {
  return (
    <div className="flex flex-col xl:flex-row gap-8 mb-12">
      {/* الصورة */}
      {post.img && (
        <div className="md:hidden xl:block xl:w-1/3">
          <img
            src={post.img}
            alt={post.title}
            className="rounded-2xl object-cover w-full h-auto"
          />
        </div>
      )}

      {/* التفاصيل */}
      <div className="flex flex-col gap-4 xl:w-2/3">
        <a href={`/single_post_page/${post.slug}/${post._id}`} className="text-4xl font-semibold">
          {post.title}
        </a>
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <span>Written by</span>
          <a
            className="text-blue-800"
            href={`/posts?author=${post.user?.name || "Giselle Geroges"}`}
          >
            {post.user?.name || "Giselle Geroges"}
          </a>
          <span>on</span>
          <span className="text-blue-800">{post.category}</span>
          <span>{format(post.createdAt)}</span>
        </div>
        {post.desc && <p>{post.desc}</p>}
        <a href={`/single_post_page/${post.slug}/${post._id}`} className="underline text-blue-800 text-sm">
          Read More
        </a>
      </div>
    </div>
  );
};

export default PostListItem;
