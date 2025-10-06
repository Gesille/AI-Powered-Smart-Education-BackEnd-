/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */


import React, { FC ,useState,useEffect} from 'react' ;
import Protected from './hooks/useProtected';
import Header from '../components/Header';
import Profile from '../components/Profile/Profile'
import { useSelector} from 'react-redux';
import { useSession } from "next-auth/react";
import { useSocialAuthMutation } from "@/redux/features/auth/authApi";
import toast from 'react-hot-toast'
import { IoMdPerson } from 'react-icons/io';
import Link from 'next/link';
import Image from 'next/image';
import avatar from "../public/assests/avatar1.jpg";
import { Footer } from '@/components/PageOfCourse/component';

type Props = {

};

const Page: FC<Props> = (props) => {
  const customMenus = [
    { name: "Courses", href: "/courselist" },
    { name: "About Us", href: "/about" },
    { name: "FAQ", href: "/faqcourse" },
    { name: "Policy", href: "/policy" },

  ];
  
    const [open,setOpen] = useState(false);
    const [activeItem,setActiveItem] = useState(5);
    const [route,setRoute] = useState("Login");
    const {user} = useSelector((state:any) => state.auth)
    const [socialAuth, { isSuccess, error }] = useSocialAuthMutation();
  const { data } = useSession();
  useEffect(() => {
    if (!user) {
      if (data) {
        socialAuth({
          email: data?.user?.email,
          name: data?.user?.name,
          avatar: data?.user?.image,
        });
      }
    }
    
    if(data === null ){
      if(isSuccess){
      toast.success("Login Successfully!")
      }
    }
    
  }, [data, user]);


    


    return (
        <div className='min-h-screen'>
            <Protected>
                <Header 
                open={open}
                setOpen={setOpen}
                setRoute={setRoute}
                route={route}
                activeItem={activeItem}
                menus={customMenus}
                />
                <Profile user={user} />
            </Protected>
            {user ? (
           
             
             
              <Image
                src={user.avatar ? user.avatar.url : avatar}
                alt=""
                width={30}
                height={30}
                className="w-[30px] h-[30px] rounded-full cursor-pointer"
                style={{border: activeItem === 5 ? "2px solid #37a39a" : "none"}}
              />
            
          ) : (
            <IoMdPerson className=" text-lg" onClick={() => setOpen(true)} />
          )}
            <Footer />

        </div>
    )
}

export default Page;