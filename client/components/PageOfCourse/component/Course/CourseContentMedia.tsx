/* eslint-disable react/jsx-key */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/jsx-no-undef */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import CoursePlayer from "@/utils/CoursePlayer";
import React, { useState, useEffect } from "react";
import {
  AiFillStar,
  AiOutlineArrowLeft,
  AiOutlineArrowRight,
  AiOutlineStar,
} from "react-icons/ai";
import Image from "next/image";
import avatar from "@/public/assests/avatar1.jpg";
import CourseContentList from "@/components/Admin/Course/CourseContentList";
import toast from "react-hot-toast";
import {
  useAddAnswerInQusetionMutation,
  useAddNewQusetionMutation,
  useAddReplyInReviewMutation,
  useAddReviewInCourseMutation,
  useGetCourseDetailsQuery,
} from "@/redux/features/courses/coursesApi";
import { format } from "timeago.js";
import { BiMessage } from "react-icons/bi";
import { VscVerifiedFilled } from "react-icons/vsc";
import Ratings from "@/utils/Ratings";
import socketIO from 'socket.io-client';

const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || ""; 
const socketId = socketIO(ENDPOINT, { transports: ["websocket"] });

type Props = {
  data: any;
  id: string;
  activeVideo: number;
  setActiveVideo: (activeVideo: number) => void;
  user: any;
  refetch: any;
};

const CourseContentMedia = ({
  data,
  id,
  user,
  activeVideo,
  setActiveVideo,
  refetch,
}: Props) => {
  const [activeBar, setAvtiveBar] = useState(0);
  const [question, setQuestion] = useState("");
  const [rating, setRating] = useState(1);
  const [review, setReview] = useState("");
  const [questionId, setQuestionId] = useState("");
  const [answer, setAnswer] = useState("");
  const [
    addAnswerInQusetion,
    {
      isSuccess: answerSuccess,
      error: answerError,
      isLoading: answerCreationLoading,
    },
  ] = useAddAnswerInQusetionMutation();

  const [reviewId, setReviewId] = useState("");

  const [isReviewReply, setIsReviewReply] = useState(false);
  const [
    addReviewInCourse,
    {
      isSuccess: reviewSuccess,
      error: reviewError,
      isLoading: reviewCreationLoading,
    },
  ] = useAddReviewInCourseMutation();

  const [reply, setReply] = useState("");

  const [
    addNewQusetion,
    { isSuccess, error, isLoading: qusetionCreationLoading },
  ] = useAddNewQusetionMutation();
  const { data: courseData, refetch: courseRefetch } = useGetCourseDetailsQuery(
    id,
    { refetchOnMountOrArgChange: true }
  );

  const [
    addReplyInReview,
    {
      isSuccess: replySuccess,
      error: replyError,
      isLoading: replyCreationLoading,
    },
  ] = useAddReplyInReviewMutation();
  const course = courseData?.course;
  const isReviewExistes = course?.reviews?.find(
    (item: any) => item.user._id === user._id
  );

  const handleQusetion = () => {
    if (question.length === 0) {
      toast.error("Question can not be empty");
    } else {
      addNewQusetion({
        question,
        courseId: id,
        contentId: data[activeVideo]._id,
      });
    }
  };

  const handleReviewReplySubmit = () => {
    if (!replyCreationLoading) {
      if (reply === "") {
        toast.error("Reply can not be empty");
      } else {
        addReplyInReview({ comment: reply, courseId: id, reviewId });
      }
    }
  };

  useEffect(() => {
    if (isSuccess) {
      setQuestion("");
      refetch();
      toast.success("Question added successfully!");
      socketId.emit("notification",{
        title:"New Question Received",
        message:`You have a new question in ${data[activeVideo].title}`,
        userId:user._id,
        role:"teacher"
      })
    }
    if (answerSuccess) {
      setAnswer("");
      refetch();
      toast.success("Answer added successfully");
      if(user.role === "admin"){
        socketId.emit("notification",{
          title:"New Reply Received",
          message:`You have a new question reply in ${data[activeVideo].title}`,
          userId:user._id,
          role:"teacher"
        })
      }
    }
    if (error) {
      if ("data" in error) {
        const errorMessage = error as any;
        toast.error(errorMessage.data.message);
      }
    }
    if (answerError) {
      if ("data" in answerError) {
        const errorMessage = answerError as any;
        toast.error(errorMessage.data.message);
      }
    }  
    if (reviewSuccess) {
      setReview("");
      setRating(1);
      courseRefetch();
      toast.success("Review added successfully!");
      socketId.emit("notification",{
        title:"New Question Received",
        message:`You have a new question in ${data[activeVideo].title}`,
        userId:user._id,
        role:"teacher"
        
      })
    }
    if (reviewError) {
      if ("data" in reviewError) {
        const errorMessage = reviewError as any;
        toast.error(errorMessage.data.message);
      }
    }
    if (replySuccess) {
      setReply("");
      courseRefetch();
      toast.success("Reply added successfully!");
    }
    if (replyError) {
      if ("data" in replyError) {
        const errorMessage = replyError as any;
        toast.error(errorMessage.data.message);
      }
    }
  }, [
    isSuccess,
    error,
    answerError,
    answerSuccess,
    reviewError,
    reviewSuccess,
    replyError,
    replySuccess,
  ]);

  const handleAnswerSubmit = () => {
    addAnswerInQusetion({
      answer,
      courseId: id,
      contentId: data[activeVideo]._id,
      questionId: questionId,
    });
  };

  const handleReviewSubmit = async () => {
    if (review.length === 0) {
      toast.error("Review ant not be empty");
    } else {
      addReviewInCourse({ review, rating, courseId: id });
    }
  };

  return (
    <div className="w-[95%] md:w-[89%] py-4 m-auto flex flex-col md:flex-row">
      {/* Course Player and Sidebar */}
      <div className="w-full md:w-[70%] pr-4">
        <div
          className="w-full relative"
          style={{ maxWidth: "100%", height: "auto" }}
        >
          {/* <CoursePlayer
            title={data[activeVideo]?.title}
            videoUrl={data[activeVideo]?.videoUrl}
          /> */}
        </div>
        <div className="w-full flex items-center justify-between py-10">
          <div
            className={`flex flex-row justify-center items-center py-[unset] px-10 rounded-full cursor-pointer bg-[#2190ff] min-h-[50px] w-[unset] text-[16px] font-sans font-semibold ${
              activeVideo === 0 && "cursor-no-drop opacity-[0.8]"
            }`}
            onClick={() =>
              setActiveVideo(activeVideo === 0 ? 0 : activeVideo - 1)
            }
          >
            <AiOutlineArrowLeft className="mr-2" />
            Prev Lesson
          </div>
          <div
            className={`w-[unset] flex flex-row justify-center items-center py-[unset] px-10 rounded-full cursor-pointer bg-[#2190ff] min-h-[50px]  text-[16px] font-sans font-semibold ${
              data.length - 1 === activeVideo && "cursor-no-drop opacity-[0.8]"
            }`}
            onClick={() =>
              setActiveVideo(
                data && data.length - 1 === activeVideo
                  ? activeVideo
                  : activeVideo + 1
              )
            }
          >
            Next Lesson
            <AiOutlineArrowRight className="ml-2" />
          </div>
        </div>
        <h1 className="pt-2 text-[25px] font-[600]">
          {data[activeVideo].title}
        </h1>
        <br />
        <div className="w-full flex p-4 items-center justify-between bg-emerald-700 bg-opacity-20 backdrop-blur shadow-[bg-slate-700] rounded shadow-inner">
          {["OverView", "Resourses", "Q & A", "Reviews"].map((text, index) => (
            <h5
              key={index}
              className={`md:text-[20px] cursor-pointer ${
                activeBar === index && "text-[#2190ff]"
              }`}
              onClick={() => setAvtiveBar(index)}
            >
              {text}
            </h5>
          ))}
        </div>
        <br />
        {activeBar === 0 && (
          <p className="text-[18px] whitespace-pre-line mb-3">
            {data[activeVideo]?.description}
          </p>
        )}
        {activeBar === 1 && (
          <div>
            {data[activeVideo]?.links.map((item: any, index: number) => (
              <div className="mb-5" key={index}>
                <h2 className="md:text-[20px] md:inline-block">
                  {item.title && item.title + " :"}
                </h2>
                <a
                  className="inline-block text-[#d94d98] md:text-[20px] md:pl-2"
                  href={item.url}
                >
                  {item.url}
                </a>
              </div>
            ))}
          </div>
        )}
        {activeBar === 2 && (
          <>
            <div className="flex w-full">
              <Image
                src={user.avatar ? user.avatar.url : avatar}
                alt=""
                width={50}
                height={50}
                className="w-[50px] h-[50px] rounded-full object-cover"
              />
              <textarea
                name=""
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                id=""
                cols={40}
                rows={5}
                placeholder="write your questions..."
                className="outline-none bg-transparent ml-3 border border-[#00000057] md:w-full p-2 w-[90%] md:text-[18px] font-serif"
              ></textarea>
            </div>
            <div className="w-full flex justify-end">
              <div
                className={`flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer bg-[#2190ff] h-[40px] min-h-[45px] w-[120px] text-[18px] mt-5 font-sans font-semibold ${qusetionCreationLoading && "cursor-not-allowed"}`}
                onClick={qusetionCreationLoading ? () => {} : handleQusetion}
              >
                Submit
              </div>
            </div>
            <br />
            <div className="w-full h-[1px] bg-[#0000003d]">
              <br />
              <div>
                <CommentReply
                  data={data}
                  activeVideo={activeVideo}
                  answer={answer}
                  setAnswer={setAnswer}
                  handleAnswerSubmit={handleAnswerSubmit}
                  user={user}
                  questionId={questionId}
                  setQuestionId={setQuestionId}
                  answerCreationLoading={answerCreationLoading}
                />
              </div>
            </div>
          </>
        )}
        {activeBar === 3 && (
          <div className="w-full">
            <>
              {!isReviewExistes && (
                <>
                  <div className="flex w-full">
                    <Image
                      src={user.avatar ? user.avatar.url : avatar}
                      alt=""
                      width={50}
                      height={50}
                      className="w-[50px] h-[50px] rounded-full object-cover"
                    />
                    <div className="w-full">
                      <h5 className="pl-3 text-[20px] font-[500]">
                        Give a Rating<span className="text-red-500">*</span>
                      </h5>
                      <div className="flex w-full ml-2 pb-3">
                        {[1, 2, 3, 4, 5].map((i) =>
                          rating >= i ? (
                            <AiFillStar
                              key={i}
                              className="mr-1 cursor-pointer"
                              color="rgb(246,186,0)"
                              size={25}
                              onClick={() => setRating(i)}
                            />
                          ) : (
                            <AiOutlineStar
                              key={i}
                              className="mr-1 cursor-pointer"
                              color="rgb(246,186,0)"
                              size={25}
                              onClick={() => setRating(i)}
                            />
                          )
                        )}
                      </div>
                      <textarea
                        name=""
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        id=""
                        cols={40}
                        rows={5}
                        placeholder="Wtite your comment..."
                        className="outline-none bg-transparent ml-3 border border-[#00000057] md:w-full p-2 w-[90%] md:text-[18px] font-serif"
                      ></textarea>
                    </div>
                  </div>
                  <div className="w-full flex justify-end">
                    <div
                      className={`flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer bg-[#2190ff] md:mr-0  mr-2 h-[40px] min-h-[45px] w-[120px] text-[18px] mt-5 font-sans font-semibold ${reviewCreationLoading && "cursor-no-drop"}`}
                      onClick={
                        reviewCreationLoading ? () => {} : handleReviewSubmit
                      }
                    >
                      Submit
                    </div>
                  </div>
                </>
              )}
              <br />
              <div className="w-full h-[1px] bg-[#4a07073d]"></div>
              <div className="w-full">
                {(course?.reviews && [...course.reviews].reverse())?.map(
                  (item: any, index: number) => (
                    <div className="w-full my-5">
                      <div className="w-full flex">
                        <div className="w-[50px] h-[50px] bg-slate-600 rounded-[50px] flex items-center justify-center cursor-pointer">
                          <h1 className="uppercase text-[18px]">
                            {item.user.name.slice(0, 2)}
                          </h1>
                        </div>
                        <div className="ml-2">
                          <h1 className="text-[18px]">{item?.user.name}</h1>
                          <Ratings rating={item.rating} />
                          <p>{item.comment}</p>
                          <small className="text-[#991481] text-sm">
                            {format(item.createdAt)}
                          </small>{" "}
                        </div>
                      </div>
                      {user.role === "admin" && item.commentReplies.length === 0 && (
                        <span
                          className="ml-10 cursor-pointer text-[16px] font-Poppins text-black"
                          onClick={() => {
                            setIsReviewReply(true);
                            setReviewId(item._id);
                          }}
                        >
                          Add Reply{" "}
                        </span>
                      )}
                      <br />
                      <br />
                      {isReviewReply && reviewId === item._id && (
                        <div className="w-full flex relative">
                          <input
                            type="text"
                            placeholder="Enter your reply..."
                            value={reply}
                            onChange={(e: any) => setReply(e.target.value)}
                            className="block md:ml-12 mt-2 outline-none  border-b border-l-pink-800 p-[5px] w-[95%]"
                          />
                          <button
                            type="submit"
                            className="absolute right-0 bottom-1"
                            onClick={handleReviewReplySubmit}
                          >
                            Submit
                          </button>
                        </div>
                      )}

                      {item.commentReplies.map((i: any, index: number) => (
                        <div className="w-full flex md:ml-16 my-5">
                          <div className="w-[50px] h-[50px] ">
                            <div className="w-[50px] h-[50px] bg-slate-600 rounded-[50px] flex items-center justify-center cursor-pointer">
                              <h1 className="uppercase text-[18px]">
                                {i.user.name.slice(0, 2)}
                              </h1>
                            </div>
                          </div>
                          <div className="pl-2">
                            <div className="flex items-center">
                              <h5 className="text-[20px]">{item.user.name}</h5>
                              {item.user.role === "admin" && (
                                <VscVerifiedFilled className="text-[#f8f53b] ml-2 text-[20px]" />
                              )}
                            </div>
                            <p>{i.comment}</p>
                            <small className="text-[#991481] text-sm">
                              {format(i.createdAt)}
                            </small>{" "}
                          </div>
                        </div>
                      ))}
                    </div>
                  )
                )}
              </div>
            </>
          </div>
        )}
      </div>
      {/* Sidebar */}
      <div className="hidden md:block md:w-[30%]">
        <CourseContentList
          setActiveVideo={setActiveVideo}
          data={data}
          activeVideo={activeVideo}
        />
      </div>
    </div>
  );
};

const CommentReply = ({
  data,
  activeVideo,
  answer,
  setAnswer,
  handleAnswerSubmit,
  user,
  questionId,
  setQuestionId,
  answerCreationLoading,
}: any) => {
  return (
    <div className="w-full my-3">
      {data[activeVideo].questions.map((item: any, index: any) => (
        <CommentItem
          key={index}
          data={data}
          answer={answer}
          questionId={questionId}
          setQuestionId={setQuestionId}
          handleAnswerSubmit={handleAnswerSubmit}
          activeVideo={activeVideo}
          item={item}
          index={index}
          setAnswer={setAnswer}
          answerCreationLoading={answerCreationLoading}
        />
      ))}
    </div>
  );
};

const CommentItem = ({
  data,
  setQuestionId,
  questionId,
  item,
  answer,
  setAnswer,
  handleAnswerSubmit,
  answerCreationLoading,
}: any) => {
  const [replyActive, setreplyActive] = useState(false);
  return (
    <div className="comment-item my-4 p-4 border rounded">
      <div className="flex mb-2">
        <div className="w-[50px] h-[50px]">
          <div className="w-[50px] h-[50px] bg-slate-600 rounded-full flex items-center justify-center cursor-pointer">
            <h1 className="uppercase text-white text-xl">
              {item.user.name.slice(0, 2)}
            </h1>
          </div>
        </div>
        <div className="pl-3">
          <h5 className="text-lg">{item.user.name}</h5>{" "}
          <p className="text-[16px] text-[#181499]">{item.question}</p>{" "}
          <small className="text-[#991481] text-sm">
            {!item.createdAt ? "" : format(item?.createdAt)}
          </small>{" "}
        </div>
      </div>
      <div className="w-full flex">
        <span
          className="md:pl-16 text-[#41442d] cursor-pointer mr-2 text-sm"
          onClick={() => {
            setreplyActive(!replyActive);

            setQuestionId(item._id);
          }}
        >
          {!replyActive
            ? item.questionReplies.length !== 0
              ? "All Replies"
              : "Add Reply"
            : "Hide Replies"}
        </span>
        <BiMessage size={20} className="cursor-pointer" fill="#99148e" />
        <span className="pl-1 mt-[-4px] cursor-pointer text-[#e32f0b]">
          {item.questionReplies.length}
        </span>
      </div>
      {replyActive && questionId === item._id &&(
        <>
          {item.questionReplies.map((item: any) => (
            <div className="w-full flex md:ml-16 my-5 text-black">
              <div className="w-[50px] h-[50px]">
                <div className="w-[50px] h-[50px] bg-slate-600 rounded-full flex items-center justify-center cursor-pointer">
                  <h1 className="uppercase text-white text-xl">
                    {item.user.name.slice(0, 2)}
                  </h1>
                </div>
              </div>
              <div className="pl-3">
                <div className="flex items-center">
                  <h5 className="text-[20px]">{item.user.name}</h5>
                  {item.user.role === "admin" && (
                    <VscVerifiedFilled className="text-[#f8f53b] ml-2 text-[20px]" />
                  )}
                </div>
                <p className="text-[16px] text-[#181499]">{item.answer}</p>
                <small className="text-[#991481]">
                  {format(item.createdAt)}
                </small>
              </div>
            </div>
          ))}
          <>
            <div className="w-full flex relative">
              <input
                type="text"
                placeholder="Enter your answer..."
                value={answer}
                onChange={(e: any) => setAnswer(e.target.value)}
                className={`block nd:ml-12 outline-none mt-2 bg-transparent border-b border-[#0be377] p-[5px] w-[95%] ${answer === "" || (answerCreationLoading && "cursor-not-allowed")}`}
              />
              <button
                type="submit"
                className="absolute right-0 bottom-1"
                onClick={handleAnswerSubmit}
                disabled={answer === "" || answerCreationLoading}
              >
                Submit
              </button>
            </div>
            <br />
          </>
        </>
      )}
    </div>
  );
};

export default CourseContentMedia;
