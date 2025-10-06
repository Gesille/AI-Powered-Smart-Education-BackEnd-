"use client";

import CourseCard from "../component/course-card"; // تأكد من أن المسار صحيح

const OTHER_COURSES = [
  {
    img: "/image/blogs/blog-2.webp",
    title: "Future of Web Development: Trends and Innovations",
    desc: "Discover the latest trends and innovations shaping the future of web development.",
    buttonLabel: "Register for free",
  },
  {
    img: "/image/blogs/blog3.jpg",
    title: "WebDev Pro Code-a-Thon: Build a Responsive Website",
    desc: "Participants will have 48 hours to create a responsive website from scratch using HTML, CSS, and JavaScript.",
    buttonLabel: "Register for free",
  },
  {
    img: "/image/blogs/blog-12.jpeg",
    title: "Ask the Experts: Frontend Web Development",
    desc: "Join our live Q&A session with our experienced instructors. Get answers to your queries, insights into best practices.",
    buttonLabel: "Get Ticket",
  },
  {
    img: "/image/blogs/blog4.svg",
    title: "Web Accessibility: Building Inclusive Websites",
    desc: "Industry experts will discuss the importance of inclusive design and share strategies for creating websites.",
    buttonLabel: "Get Ticket",
  },
];

export function OtherCourses() {
  return (
    <section className="pb-20 px-8">
      <div className="container mx-auto mb-20 text-center">
        {/* Title */}
        <h2 className="text-3xl font-semibold text-blue-gray-800 mb-4">
          Other Courses in the future(PLAN)
        </h2>

        {/* Subtitle */}
        <p className="mx-auto w-full px-4 font-normal text-lg text-gray-500 lg:w-6/12">
          Looking to elevate your web development skills? Browse through 1,000+ web development courses and find the one that fits your needs.
        </p>
      </div>

      {/* Courses */}
      <div className="container mx-auto grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 xl:grid-cols-4">
        {OTHER_COURSES.map((props, idx) => (
          <CourseCard key={idx} {...props} />
        ))}
      </div>
    </section>
  );
}

export default OtherCourses;
