import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import ReviewCard from "./ReviewCard";

export const reviews = [
  {
    name: "Liam Smith",
    avatar: "/assests/1.png",
    profession: "Architect | UrbanDesign Inc.",
    comment:
      "This platform has been an invaluable resource and the insights shared by the instructors have helped me refine my designs. Whether you're a beginner or an experienced architect, there’s something here for everyone.",
  },
  {
    name: "Olivia Brown",
    avatar: "/assests/2.jpg",
    profession: "Writer | Creative Publishing",
    comment:
      "I’ve always loved writing, but I struggled with structuring my ideas into compelling narratives. After completing several courses on this platform, I can confidently say my storytelling skills have improved tremendously. The courses are well-structured, with expert guidance and actionable feedback. I’ve learned valuable techniques for character development, pacing, and crafting unforgettable plots.",
  },
  {
    name: "Sophia Taylor",
    avatar: "/assests/3.jpg",
    profession: "UX/UI Designer | DigitalCreative",
    comment:
      "As a UX/UI designer, I’m always looking for ways to stay ahead of design trends and improve my craft. The courses on this platform have been absolutely instrumental in helping me develop a more user-centric approach. I’ve learned advanced techniques in wireframing, prototyping, and user research that I now apply to every project I work on. The real-world examples and in-depth discussions of design principles have elevated my skills, and I can see the direct impact in my work and client feedback."
  },
  {
    name: "James White",
    avatar: "/assests/4.jpg",
    profession: "Chef | Gourmet Foods",
    comment:
      "I've been working as a chef for over 10 years.The in-depth tutorials on everything from food presentation to advanced cooking techniques have broadened my culinary knowledge and made me a more confident chef.And the feedback from our customers has been overwhelmingly positive.",
  },
  {
    name: "Isabella Rodriguez",
    avatar: "/assests/5.jpg",
    profession: "Fashion Designer | ChicStyles Ltd.",
    comment:
      "Fashion design is a constantly evolving field, and staying ahead of trends is essential. These courses have provided me with a deeper understanding of the latest design principles, textile innovations, and fashion forecasting. The instructors are incredibly knowledgeable, and they offer unique insights into the creative process and business aspects of fashion. I’ve been able to apply what I’ve learned to my own collections, resulting in more cohesive, trend-forward designs. ",
  },
  {
    name: "Mason Davis",
    avatar: "/assests/6.jpg",
    profession: "Web Developer | CodeCraft Inc.",
    comment:
      "As a professional web developer, I’m always looking to improve my coding skills and learn new technologies. This platform has been a game-changer for me. I’ve completed multiple web development courses, including ones on advanced JavaScript, React, and responsive design. Each course has been incredibly detailed, with hands-on projects that helped solidify my learning. The instructors are industry experts, and their real-world examples have given me the confidence to tackle complex projects.",
  },
];

const Reviews = () => {
  return (
    <div className="relative py-10 px-4 bg-gray-50 rounded-lg shadow-md overflow-hidden">
      {/* الأشكال الوهمية في الخلفية */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-60 h-60 bg-purple-200 opacity-20 rounded-full blur-2xl"></div>
        <div className="absolute top-1/3 right-12 w-48 h-48 bg-blue-300 opacity-25 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-1/4 w-32 h-32 bg-green-300 opacity-20 rounded-full blur-2xl"></div>
      </div>

      <div className="text-center mb-10 relative z-10">
        <h3 className="text-3xl font-bold text-gray-800 mb-4">
          Our Students Are <span className="text-gradient">Our Strength</span>
        </h3>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover what our students have to say about their learning experience with us. They are our greatest asset, and their success stories drive our mission forward.
        </p>
      </div>
      
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={40}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{ delay: 3000 }}
        className="w-full md:w-3/4 lg:w-1/2 mx-auto relative z-10"
      >
        {reviews.map((review, index) => (
          <SwiperSlide key={index}>
            <ReviewCard item={review} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
export default Reviews;





