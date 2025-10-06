/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
import Header from '@/components/Header';
import React, { useEffect, useState } from 'react';
import { Footer } from '@/components/PageOfCourse/component';
import OrderPage from '@/components/PageOfLib/component/OrderPage';

type Props = {};

const About = () => {
  const customMenus = [
    { name: "Courses", href: "/courseslist" },
    { name: "About Us", href: "/about" },
    { name: "Policy", href: "/policy" },
    { name: "FAQ", href: "/faqcourse" },
  ];
  const [open, setOpen] = useState(false);
  const [route, setRoute] = useState("Login");

  return (
    <div className="relative">
      {/* تثبيت الهيدر */}
      <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
        <Header
          open={open}
          setOpen={setOpen}
          setRoute={setRoute}
          route={route}
          activeItem={3}
          menus={customMenus}
        />
      </div>

      <div className="mt-[70px]">
        <OrderPage />
      </div>

      <div style={{ borderTop: "1px solid #ccc", marginTop: "20px" }} />
      <Footer />
    </div>
  );
};

export default About;
