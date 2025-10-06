/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { FC, useState, useEffect } from "react";
import { ProSidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Box, IconButton, Typography, Collapse } from "@mui/material";
import "react-pro-sidebar/dist/css/styles.css";
import avatarDefault from "../../../public/assests/avatar1.jpg";
import { useSelector } from "react-redux";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { AddShoppingCartIcon, ArrowBackIosIcon, ArrowForwardIosIcon, ExitToAppIcon, HomeOutlinedIcon, ManageHistoryIcon, MenuBookIcon, OndemandVideoIcon, VideoCallIcon, WysiwygIcon } from "./Icon";

interface itemProps {
  title: string;
  to: string;
  icon: JSX.Element;
  selected: string;
  setSelected: any;
}
const Item: FC<itemProps> = ({ title, to, icon, selected, setSelected }) => {
    return (
      <MenuItem
        active={selected === title}
        onClick={() => setSelected(title)}
        icon={icon}
      >
        <Typography className="!text-[16px] !font-serif">{title}</Typography>
        <Link href={to} />
      </MenuItem>
    );
  };

  
  const Sidebar = () => {
    const { user } = useSelector((state: any) => state.auth);
    const [isCollapsed, setIsCollpsed] = useState(false);
    const [selected, setSelected] = useState("Dashboard");
    const [mounted, setMounted] = useState(false);
    const [openTeacherCourses, setOpenTeacherCourses] = useState(false);
    const [openTeacherLib,setOpenTeacherLib] = useState(false) // حالة لتبديل عرض القائمة المنسدلة
    const [openTeacherQuize,setOpenTeacherQuize] = useState(false) // حالة لتبديل عرض القائمة المنسدلة
    const { theme } = useTheme();

    useEffect(() => setMounted(true), []);
    if (!mounted) return null;
    return (
        <Box
          sx={{
            "& .pro-sidebar-inner": {
              backgroundColor: "cadetblue !important",
            },
            "& .pro-icon-wrapper": {
              backgroundColor: "transparent !important",
            },
            "& .pro-menu-items.active": {
              color: "#6870fa !important",
            },
            "& .pro-inner-item": {
              padding: "5px 35px 5px 20px !important",
              opacity: 1,
            },
            "& .pro-menu-item": {
              color: `${theme !== "dark" && "#000"}`,
            },
          }}
          className="bg-white"
        >

<ProSidebar
        collapsed={isCollapsed}
        style={{
          height: "100vh",
          left: 0,
          top: 0,
          position: "fixed",
          width: isCollapsed ? "0%" : "10%",
        }}
      >
 <Menu iconShape="square">
          {/* LOGO AND MENU ICON */}
          <MenuItem
            onClick={() => setIsCollpsed(!isCollapsed)}
            icon={isCollapsed ? <ArrowForwardIosIcon /> : undefined}
            style={{
              margin: "5px 0 10px 0",
            }}
          >
            {!isCollapsed && (
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <h3 className="text-[25px] font-serif uppercase text-black">
                  WelcomeBack
                </h3>
                <IconButton
                  onClick={() => setIsCollpsed(!isCollapsed)}
                  className="inline-block"
                >
                  <ArrowBackIosIcon className="text-black" />
                </IconButton>
              </Box>
            )}
          </MenuItem>
          {!isCollapsed && (
            <Box mb="25px">
              <Box display="flex" justifyContent="center" alignItems="center">
                <Image
                  alt="profile-user"
                  width={100}
                  height={100}
                  src={user?.avatar ? user.avatar.url : avatarDefault}
                  style={{
                    cursor: "pointer",
                    borderRadius: "50%",
                    border: "3px solid #5b6fe6",
                  }}
                />
              </Box>
              <Box textAlign="center">
                <Typography
                  variant="h4"
                  className="!text-[20px] text-black"
                  sx={{ m: "10px 0 0 0" }}
                >
                  {user?.name}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ m: "10px 0 0 0 " }}
                  className="!text-[20px] text-black capitalize"
                >
                  - {user?.role}
                </Typography>
              </Box>
            </Box>
          )}
          <Box paddingLeft={isCollapsed ? undefined : "10%"}>
            <Item
              title="Dashboard"
              to="/teacher"
              icon={<HomeOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
     {/* قائمة منسدلة "Online Courses" */}
     <MenuItem
              onClick={() => setOpenTeacherCourses(!openTeacherCourses)} // تغيير حالة القائمة المنسدلة
              icon={<WysiwygIcon />}
              style={{
                marginTop: "15px",
                paddingLeft: "20px",
                color: "#fc6f03",
                fontWeight: "400",
                fontSize: "18px",
              }}
            >
              {!isCollapsed && " Courses"}
            </MenuItem>

            <Collapse in={openTeacherCourses} timeout="auto" unmountOnExit>
              <Box sx={{ paddingLeft: "30px", transition: "all 0.3s ease" }}>

              <Item
                  title="Create Course"
                  to="/create-course"
                  icon={<VideoCallIcon />}
                  selected={selected}
                  setSelected={setSelected}
                />
 <Item
                  title="Live Courses"
                  to="/courses"
                  icon={<OndemandVideoIcon />}
                  selected={selected}
                  setSelected={setSelected}
                />

                
                </Box>
                </Collapse>

              {/* قائمة منسدلة "Online library" */}
     <MenuItem
              onClick={() => setOpenTeacherLib(!openTeacherLib)} // تغيير حالة القائمة المنسدلة
              icon={<WysiwygIcon />}
              style={{
                marginTop: "15px",
                paddingLeft: "20px",
                color: "#fc6f03",
                fontWeight: "400",
                fontSize: "18px",
              }}
            >
              {!isCollapsed && " Libraray"}
            </MenuItem>

            <Collapse in={openTeacherLib} timeout="auto" unmountOnExit>
              <Box sx={{ paddingLeft: "30px", transition: "all 0.3s ease" }}>
              <Item
                  title="Manage Books"
                  to="/manageBooks"
                  icon={<MenuBookIcon />}
                  selected={selected}
                  setSelected={setSelected}
                />
              <Item
                  title="Manage Orders"
                  to="/manageOrder"
                  icon={<AddShoppingCartIcon />}
                  selected={selected}
                  setSelected={setSelected}
                />
 

                
                </Box>
                </Collapse>



  <MenuItem
              onClick={() => setOpenTeacherQuize(!openTeacherQuize)} // تغيير حالة القائمة المنسدلة
              icon={<WysiwygIcon />}
              style={{
                marginTop: "15px",
                paddingLeft: "20px",
                color: "#fc6f03",
                fontWeight: "400",
                fontSize: "18px",
              }}
            >
              {!isCollapsed && "Examination"}
            </MenuItem>

            <Collapse in={openTeacherQuize} timeout="auto" unmountOnExit>
              <Box sx={{ paddingLeft: "30px", transition: "all 0.3s ease" }}>
              <Item
                  title="Create Quize"
                  to="/createquize"
                  icon={<MenuBookIcon />}
                  selected={selected}
                  setSelected={setSelected}
                />
              

                
                </Box>
                </Collapse>

           






             




         
            

            

           
           
          </Box>
        </Menu>

      </ProSidebar>

        </Box>
    )

  }

  export default Sidebar;

