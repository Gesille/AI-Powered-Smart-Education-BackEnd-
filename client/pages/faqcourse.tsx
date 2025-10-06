/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable react-hooks/rules-of-hooks */
import Header from '@/components/Header';
import React, { useState } from 'react'
import FAQ from '@/components/PageOfCourse/app/faq';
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
    const [activeItem,setActiveItem] = useState(3);
    const [route,setRoute] = useState("Login");
  return (
    <div className='min-h-screen'>
     <Header
        open={open}
        setOpen={setOpen}
        setRoute={setRoute}
        route={route}
        activeItem={activeItem}
        menus={customMenus}
      />
      
      <FAQ />
      <div style={{ borderTop: "1px solid #ccc", marginTop: "20px" }} />
      <Footer />
    </div>
  )
}

export default about
