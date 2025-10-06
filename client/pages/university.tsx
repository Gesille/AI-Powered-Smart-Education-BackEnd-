/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from "react";
import Homepage from "@/components/university/app/Homepage";
import Header from "@/components/Header";

const Univ = () => {
  const menus = [
    { name: "Courses", href: "/courseslist" },
    { name: "About Us", href: "/about" },
    { name: "Policy", href: "/policy" },
    { name: "FAQ", href: "/faqcourse" },
  ];
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(3);
  const [route, setRoute] = useState("Login");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
        <Header
          open={open}
          setOpen={setOpen}
          setRoute={setRoute}
          route={route}
          activeItem={activeItem}
          menus={menus}
        />
      </div>

      {/* Page Content Section */}
      <div className="pt-16 px-6 sm:px-10 md:px-20 lg:px-32">
       <Homepage />
        
      </div>
    </div>
  );
};

export default Univ;
