/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { IoIosGlobe, IoMdSearch, IoMdPerson } from "react-icons/io";
import Head from "next/head";
import Link from 'next/link'

import CustomModal from "../utils/CustomModal";
import Login from "./Auth/Login";
import SignUp from "./Auth/SignUp";
import Verification from "./Auth/Verification";
import { useSelector } from "react-redux";
import Image from "next/image";
import avatar from "../public/assests/avatar1.jpg";
import { useSession } from "next-auth/react";
import { useLogOutQuery, useSocialAuthMutation } from "@/redux/features/auth/authApi";
import toast from 'react-hot-toast';
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";


type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
  route: string;
  activeItem: number;
  setRoute: (route: string) => void;
  menus?: Array<{ name: string; href: string }>;
};

function Header({ route, setRoute, activeItem }: Props) {
  const [active, setActive] = React.useState(0);
  const { user } = useSelector((state: any) => state.auth);
  const { data, status } = useSession();
  const [socialAuth, { isSuccess, error }] = useSocialAuthMutation();
  const [logout, setLogout] = useState(false);
  
  // LogOut Query
  const { isLoading } = useLogOutQuery(undefined, {
    skip: !logout,
  });

  useEffect(() => {
    if (!isLoading && data && !user) {
      socialAuth({
        email: data?.user?.email,
        name: data?.user?.name,
        avatar: data?.user?.image,
      });
    }

    // Handle successful login or logout
    if (isSuccess && data === null && !user) {
      toast.success("Login Successfully!");
    }

    if (data === null && !isLoading && !user) {
      setLogout(true);  // Set logout if session data is null
    }
  }, [data, user, isLoading, isSuccess, socialAuth]);

  const [open, setOpen] = useState(false);

  const menus = [
    { name: "university", href: "/university" },
    { name: "Courses", href: "/courseslist" },
    { name: "Library", href: "/page_of_lib" },
    { name: "Quize", href: "/page_of_quize" },
    { name: "AR", href: "/page_of_ar" },
  ];

  return (
    <div className="fixed z-index mt-5 flex w-full flex-wrap items-center justify-between gap-2 px-5 text-xs font-medium uppercase opacity-90 md:px-10">
      <Head>
        <title>Cool Project</title>
      </Head>
      <div className="flex items-center gap-2 font-medium tracking-[4px]">
        <IoIosGlobe className="text-xl" />
        Augmented Reality
      </div>
      <ul className="flex flex-wrap items-center gap-3 text-[11px] md:gap-10">
        {menus.map((menu, index) => (
          <motion.li
            layout
            key={index}
            className={`${
              active === index ? "border-b-2 border-b-yellow-500" : ""
            } inline-block cursor-pointer border-b-yellow-500 transition duration-300 ease-in-out hover:border-b-2 hover:text-white`}
          >
            <Link href={menu.href} onClick={() => setActive(index)}>
              {menu.name}
            </Link>
          </motion.li>
        ))}
        <div className="flex items-center gap-6">
          <IoMdSearch className="text-lg" />
          
          {user ? (
            <Link href={"/profile"}>
              <Image
                src={user?.avatar ? user.avatar.url : avatar}
                alt="user-avatar"
                width={30}
                height={30}
                className="w-[30px] h-[30px] rounded-full cursor-pointer"
                style={{ border: activeItem === 5 ? "2px solid #37a39a" : "none" }}
              />
            </Link>
          ) : (
            <IoMdPerson className="text-lg" onClick={() => setOpen(true)} />
          )}
        </div>
      </ul>
      <div className="w-full absolute">
        {open && route === "Login" && (
          <CustomModal
            open={open}
            setOpen={setOpen}
            setRoute={setRoute}
            activeItem={activeItem}
            component={Login}
          />
        )}

        {open && route === "Sign-Up" && (
          <CustomModal
            open={open}
            setOpen={setOpen}
            setRoute={setRoute}
            activeItem={activeItem}
            component={SignUp}
          />
        )}

        {open && route === "Verification" && (
          <CustomModal
            open={open}
            setOpen={setOpen}
            setRoute={setRoute}
            activeItem={activeItem}
            component={Verification}
          />
        )}
      </div>
    </div>
  );
}

export default Header;
