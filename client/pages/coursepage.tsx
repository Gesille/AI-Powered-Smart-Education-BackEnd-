/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import Header from "@/components/Header";
import React, { useState } from "react";
import Reviews from '@/components/PageOfCourse/component/reviews'
import OnlineCourse from "@/components/PageOfCourse/app/online-course";
import WhyChooseUs from "@/components/PageOfCourse/app/why-choose-us";
import Hero from '@/components/Hero'
import FAQ from "@/components/PageOfCourse/app/faq";
import OtherCourses from "@/components/PageOfCourse/app/other-courses";
import Footer from "@/components/PageOfCourse/component/footer";
import Courses from "@/components/PageOfCourse/component/Route/Courses";

const coursepage = () => {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(1);
  const [route, setRoute] = useState("Login");
  const customMenus = [
    { name: "Courses", href: "/courseslist" },
    { name: "About Us", href: "/about" },
    { name: "Policy", href: "/policy" },
    { name: "FAQ", href: "/faqcourse" },
  ];
  return (
    <div>
      <Header
        open={open}
        setOpen={setOpen}
        setRoute={setRoute}
        route={route}
        activeItem={activeItem}
        menus={customMenus}
      />
      
      <OnlineCourse />
      <WhyChooseUs />
      <Courses />
      <Hero />
      <Reviews />
     <FAQ />
      <OtherCourses />
      <Footer />
    </div>
  );
};

export default coursepage;
