/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable react-hooks/rules-of-hooks */
import Header from '@/components/Header';
import React, { useEffect, useState } from 'react'

import { Footer } from '@/components/PageOfCourse/component';
import Checkout from '@/components/PageOfLib/component/checkout';


type Props = {
  id: string;
};


const about = ({ id }: Props) => {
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
    <div className=''>
     <Header
        open={open}
        setOpen={setOpen}
        setRoute={setRoute}
        route={route}
        activeItem={3}
        menus={customMenus}
      />
      
     
        <Checkout  />
          
    
      <div style={{ borderTop: "1px solid #ccc", marginTop: "20px" }} />
      <Footer />
    </div>
  )
}

export default about
