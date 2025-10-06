/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */

import React, { useState } from "react";

import Footer from "@/components/PageOfCourse/component/footer";

import Hero from "@/components/PageOfLib/app/hero";
import OutImpressiveStats from "@/components/PageOfLib/app/out-impressive-stats";
import CoursesCategories from "@/components/PageOfLib/app/courses-categories";
import TESTIMONIAL from "@/components/PageOfLib/app/testimonial";
import Events from "@/components/PageOfLib/app/events";
import StudentsFeedback from "@/components/PageOfLib/app/students-feedback";
import Home from "@/components/PageOfLib/app/searchToggle";
import Header from "@/components/Header";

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
      <div className="fixed top-0 left-0 w-full z-50 text-white">
        <Header
          open={open}
          setOpen={setOpen}
          setRoute={setRoute}
          route={route}
          activeItem={activeItem}
          menus={customMenus}
        />
      </div>

      <Hero />
      <div className="my-40"></div>

      <OutImpressiveStats />
      <CoursesCategories />
      <Home />
      <TESTIMONIAL />
      <Events />
      <StudentsFeedback />
      <Footer />
    </div>
  );
};

export default coursepage;
