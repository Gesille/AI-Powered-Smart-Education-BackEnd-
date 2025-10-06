/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable react-hooks/rules-of-hooks */
import Header from '@/components/Header';
import React, { useState } from 'react';
import { Footer } from '@/components/PageOfCourse/component';
import CartPage from '@/components/PageOfLib/component/CartPage';
import PostListPage from '@/components/university/app/PostListPage';

type Props = {}

const About = (props: Props) => {
  const customMenus = [
    { name: "Courses", href: "/courseslist" },
    { name: "About Us", href: "/about" },
    { name: "Policy", href: "/policy" },
    { name: "FAQ", href: "/faqcourse" },
  ];

  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(3);
  const [route, setRoute] = useState("Login");

  return (
    <div className="relative min-h-screen">
      {/* Header Section */}
      <Header
        open={open}
        setOpen={setOpen}
        setRoute={setRoute}
        route={route}
        activeItem={activeItem}
        menus={customMenus}
      />
      
      {/* Page Content */}
      <main className="pt-20 px-4 lg:px-8">
        {/* تأكد من وجود تباعد من أعلى لتجنب التداخل مع Header */}
        <PostListPage />
      </main>

      {/* Divider */}
      <div className="border-t border-gray-300 my-6" />

      {/* Footer Section */}
      <Footer />
    </div>
  );
};

export default About;
