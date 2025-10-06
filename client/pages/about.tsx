/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable react-hooks/rules-of-hooks */
import Header from '@/components/Header';
import React, { useState } from 'react'
import About from '../components/PageOfCourse/component/About/About'
import { Footer } from '@/components/PageOfCourse/component';
type Props = {}

const about = (props:Props) => {
  const customMenus = [
    { name: "Courses", href: "/courseslist" },
    { name: "About Us", href: "/about" },
    { name: "Policy", href: "/policy" },
    { name: "FAQ", href: "/faqcourse" },
  ];
  const [open,setOpen] = useState(false);
    const [activeItem,setActiveItem] = useState(2);
    const [route,setRoute] = useState("Login");
  return (
    <div>
     <Header
        open={open}
        setOpen={setOpen}
        setRoute={setRoute}
        route={route}
        activeItem={2}
        menus={customMenus}
      />
    
      <About />
      <div style={{ borderTop: "1px solid #ccc", marginTop: "20px" }} />
      <Footer />
    </div>
  )
}

export default about
