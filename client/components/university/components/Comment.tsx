/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { format } from "timeago.js";
import Image from "./Image";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import { useDeleteCommentMutation } from "@/redux/features/post/postApi";

interface User {
  name: string;
  img: string;
}

interface Comment {
  _id: string;
  user: User;
  createdAt: string;
  desc: string;
}

interface CommentProps {
  comment: Comment;
  postId: string;
}

const Comment = ({ comment, postId, refetch }: CommentProps & { refetch: () => void }) => {
  const currentUser = useSelector((state: any) => state.auth.user); // جلب بيانات المستخدم من Redux
  const role = currentUser?.role;
  const [deleteComment, { isLoading: isDeleting }] = useDeleteCommentMutation();

  const handleDelete = async () => {
    try {
      await deleteComment(comment._id).unwrap();
      toast.success("Comment deleted successfully");
      refetch();
    } catch (error: any) {
      toast.error("Failed to delete comment.");
    }
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl mb-8 transition-transform hover:scale-105">
      <div className="flex items-center gap-4">
        <div className="w-[50px] h-[50px]">
          <div className="w-[50px] h-[50px] bg-slate-600 rounded-full flex items-center justify-center cursor-pointer">
            <h1 className="uppercase text-[18px] text-white">{comment.user?.name.slice(0, 2) || "GG"}</h1>
          </div>
        </div>
        <div className="flex flex-col">
          <span className="font-medium text-lg text-gray-800">{comment.user?.name || "Giselle Geroges"}</span>
          <span className="text-xs text-gray-500">{format(comment.createdAt)}</span>
        </div>
        {currentUser &&
          (comment.user?.name || "Giselle Geroges" === currentUser.name || role === "admin") && (
            <span
              className="ml-auto text-xs text-red-500 hover:text-red-700 cursor-pointer transition-all"
              onClick={handleDelete}
            >
              delete {isDeleting && <span className="ml-1">(in progress)</span>}
            </span>
          )}
      </div>
      <div className="mt-4">
        <p className="text-gray-700 text-sm">{comment.desc}</p>
      </div>
    </div>
  );
};

export default Comment;
