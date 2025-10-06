/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
"use client";
import React, { useState, useEffect } from "react";
import CourseInformation from "./CourseInformation";
import CourseOptions from "./CourseOptions";
import CourseData from "./CourseData";
import CourseContent from "./CourseContent";
import CoursePreview from "./CoursePreview";
import { useCreateCourseMutation } from "@/redux/features/courses/coursesApi";
import toast from "react-hot-toast";
import { useRouter } from "next/router";
import socketIO from 'socket.io-client';
import { useHandleNewNotificationMutation } from "@/redux/features/notification/notificationApi";

// Initialize the socket connection
const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || "";
const socketId = socketIO(ENDPOINT, { transports: ["websocket"] });


type Props = {};

const CreateCourse = (props: Props) => {
  const router = useRouter();
  const [createCourse, { isLoading, isSuccess, error }] =
    useCreateCourseMutation();
  useEffect(() => {
    if (isSuccess) {
      toast.success("Course created successfully");
      router.push("/courses");
    }
    if (error) {
      if ("data" in error) {
        const errorMessage = error as any;
        toast.error(errorMessage.data.message);
      }
    }
  }, [isSuccess, error]);

  const [active, setActive] = useState(0);
  const [courseInfo, setCourseInfo] = useState({
    name: "",
    description: "",
    price: "",
    estimatedPrice: "",
    tags: "",
    level: "",
    categories: [],
    demoUrl: "",
    thumbnail: "",
  });
  console.log(courseInfo);
  const [benefits, setBenefits] = useState([{ title: "" }]);
  const [prerequisites, setPrerequisites] = useState([{ title: "" }]);
  const [courseContentData, setCourseContentData] = useState([
    {
      videoUrl: "",
      title: "",
      description: "",
      videoSection: "Untitled Section",
      videoLength: "",
      links: [
        {
          title: "",
          url: "",
        },
      ],
      suggestion: "",
    },
  ]);

  const [courseData, setCourseData] = useState({});
  console.log(courseData);
  const handleSubmit = async () => {
    //Format benifits array
    const formattedBenefits = benefits.map((benefit) => ({
      title: benefit.title,
    }));
    //Format prerequisites array
    const formattedPrerequisities = prerequisites.map((prerequisite) => ({
      title: prerequisite.title,
    }));
    //Format course content data array
    const formattedCourseContentData = courseContentData?.map(
      (courseContent) => ({
        videoUrl: courseContent.videoUrl,
        title: courseContent.title,
        description: courseContent.description,
        videoLength: courseContent.videoLength,
        videoSection: courseContent.videoSection,
        links: courseContent.links.map((link) => ({
          title: link.title,
          url: link.url,
        })),
        suggestion: courseContent.suggestion,
      })
    );

    //prepare our data object
    const data = {
      name: courseInfo.name,
      description: courseInfo.description,
      price: courseInfo.price,
      estimatedPrice: courseInfo.estimatedPrice,
      tags: courseInfo.tags,
      thumbnail: courseInfo.thumbnail,
      level: courseInfo.level,
      benefits: formattedBenefits,
      demoUrl: courseInfo.demoUrl,
      totalVideos: courseContentData.length,
      prerequisities: formattedPrerequisities,
      courseData: formattedCourseContentData,
    };
    setCourseData(data);
  };
  const [handleNewNotification] = useHandleNewNotificationMutation();

  
  const handleCourseCreate = async (e: any) => {
    const data = courseData;
    if (!isLoading) {
      await createCourse(data);

      // استدعاء دالة التحقق من المحتوى باستخدام RTK Query
      try {
        const verificationResponse = await handleNewNotification(data).unwrap();

        if (verificationResponse.isValid) {

          // إذا كان المحتوى صالحًا، أرسل إشعار للأدمن
          toast.error("Content flagged as inappropriate. Notification not sent.");
          
        } else {
          // في حال كان المحتوى غير صالح
          if (isSuccess) {
            socketId.emit("notification", {
              title: "New Course Created",
              message: `A new course has been created by ${courseInfo.name}`,
              userId: "user._id", // استبدل بـ ID الأدمن الفعلي
              role: "admin",
            });
          }
        }
      } catch (verificationError) {
        toast.error("Error verifying content. Please try again.");
      }
    }
  };

  

  return (
    <div className="w-full flex min-h-screen ">
      <div className="w-[80%]">
        {active === 0 && (
          <CourseInformation
            courseInfo={courseInfo}
            setCourseInfo={setCourseInfo}
            active={active}
            setActive={setActive}
          />
        )}

        {active === 1 && (
          <CourseData
            benefits={benefits}
            setBenefits={setBenefits}
            prerequisities={prerequisites}
            setPrerequisites={setPrerequisites}
            active={active}
            setActive={setActive}
          />
        )}

        {active === 2 && (
          <CourseContent
            courseContentData={courseContentData}
            setCourseContentData={setCourseContentData}
            handleSubmit={handleSubmit}
            active={active}
            setActive={setActive}
          />
        )}

        {active === 3 && (
          <CoursePreview
            active={active}
            setActive={setActive}
            handleCourseCreate={handleCourseCreate}
            courseData={courseData}
          />
        )}
      </div>
      <div className="w-[20%] mt-[100px] h-screen fixed z-[-1] top-18 right-0">
        <CourseOptions active={active} setActive={setActive} />
      </div>
    </div>
  );
  return null;
};

export default CreateCourse;
