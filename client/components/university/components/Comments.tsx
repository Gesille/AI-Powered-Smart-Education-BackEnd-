/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useRef } from "react";
import {  useSelector } from "react-redux";

import { toast } from "react-hot-toast";
import Comment from "./Comment";
import { useAddCommentMutation, useGetCommentsByPostIdQuery } from "@/redux/features/post/postApi";

interface CommentsProps {
  postId: string;
}
interface CommentType {
  _id: string;
  desc: string;
  user: {
    name: string;
    img?: string;
  };
  createdAt: string;
}
const Comments = ({ postId }: CommentsProps) => {
  const user = useSelector((state: any) => state.auth.user); // جلب بيانات المستخدم من Redux
  const [addComment, { isLoading: isAdding }] = useAddCommentMutation();
  const { data, isLoading, error,refetch} = useGetCommentsByPostIdQuery(postId);
  
  const comments = data?.data || [];

  const commentInputRef = useRef<HTMLTextAreaElement>(null); 

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const formData = new FormData(e.target as HTMLFormElement);

  const newComment = {
    desc: formData.get("desc") as string,
    postId,
  };

  try {
    await addComment(newComment).unwrap();
    toast.success("Comment added successfully!");
    refetch(); 
    if (commentInputRef.current) {
      commentInputRef.current.value = "";
    }
  } catch (err) {
    toast.error("Failed to add comment.");
  }
};

  return (
    <div className="flex flex-col gap-8 lg:w-3/5 mb-12">
      <h1 className="text-xl text-gray-500 underline">Comments</h1>
      <form onSubmit={handleSubmit} className="flex items-center justify-between gap-8 w-full">
        <textarea
        ref={commentInputRef}
          name="desc"
          placeholder="Write a comment..."
          className="w-full p-4 rounded-xl"
          required
        />
        <button
          type="submit"
          className="bg-blue-800 px-4 py-3 text-white font-medium rounded-xl"
          disabled={isAdding}
        >
          {isAdding ? "Sending..." : "Send"}
        </button>
      </form>

      {isLoading ? (
        "Loading..."
      ) : error ? (
        "Error loading comments!"
      ) : (
        comments?.map((comment:Comment) => (
          <Comment key={comment._id} comment={comment} postId={postId} refetch={refetch}/>
        ))
      )}
    </div>
  );
};

export default Comments;
