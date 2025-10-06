/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Righteous } from "next/font/google";
import { AnimatePresence } from "framer-motion";
import React, { FC, useState } from "react";
import Header from "../components/Header";
import BackgroundImage from "../components/BackgroundImage";
import Slides from "../components/Slides";
import SlideInfo from "../components/SlideInfo";
import Controls from "../components/Controls";

interface Props {}
const inter = Righteous({
  subsets: ["latin"],
  weight: ["400"],
});
export type Data = {
  img: string;
  title: string;
  description: string;
  location: string;
  route?: string;
};

export type CurrentSlideData = {
  data: Data;
  index: number;
};

const Home: FC<Props> = (props) => {
  const [data, setData] = React.useState<Data[]>(sliderData.slice(1));
  const [transitionData, setTransitionData] = React.useState<Data>(
    sliderData[0]
  );
  const [currentSlideData, setCurrentSlideData] =
    React.useState<CurrentSlideData>({
      data: initData,
      index: 0,
    });
  const [open, setOpen] = useState(false);
  const [route, setRoute] = useState("Login");
  const [activeItem, setactiveItem] = useState(0);

  return (
    <main
      className={`
       ${inter.className}
        relative min-h-screen select-none overflow-hidden text-white antialiased`}
    >
      <AnimatePresence>
        <BackgroundImage
          transitionData={transitionData}
          currentSlideData={currentSlideData}
        />
        <div className="  absolute z-20  h-full w-full">
          <Header
            open={open}
            setOpen={setOpen}
            setRoute={setRoute}
            route={route}
            activeItem={activeItem}
          />
          <div className=" flex h-full w-full grid-cols-10 flex-col md:grid">
            <div className=" col-span-4 mb-3 flex h-full flex-1 flex-col justify-end px-5 md:mb-0 md:justify-center md:px-10">
              <SlideInfo
                transitionData={transitionData}
                currentSlideData={currentSlideData}
              />
            </div>
            <div className=" col-span-6 flex h-full flex-1 flex-col justify-start p-4 md:justify-center md:p-10">
              <Slides data={data} />
              <Controls
                currentSlideData={currentSlideData}
                data={data}
                transitionData={transitionData}
                initData={initData}
                handleData={setData}
                handleTransitionData={setTransitionData}
                handleCurrentSlideData={setCurrentSlideData}
                sliderData={sliderData}
              />
            </div>
          </div>
        </div>
      </AnimatePresence>
    </main>
  );
};

const sliderData = [
  {
    img: "/1.jpg",
    location: "UNIVERSITY",
    description:
      "Al-Hawash Private University aspires to be a recognized academic leader in innovation and quality in teaching and learning.",
    title: "ALHAWASH-PRIVATE UNIVERSITY",
    route: "/university",
  },
  {
    img: "/2.jpg",
    title: "Virtual Reality",
    description:
      "Virtual reality (VR) is a simulated experience that employs 3D near-eye displays and pose tracking to give the user an immersive feel of a virtual world.",
    location: "AR",
  },
  {
    img: "/3.jpg",
    title: "Library",
    description:
      "Z-Library. The world's largest ebook library | b-ok z Ebooks 1 library. Find books Download Free Online books store on Z-Library",
    location: "Book Now",
    route: "/page_of_lib",
  },
  {
    img: "/4.jpg",
    title: "Online Courses",
    description:
      "Study online at Alhawash private University, 100% flexible online masters. View all courses now! Advance your career from anywhere! ",
    location: "LMS",
    route: "/coursepage",
  },
  {
    img: "/7.png",
    title: "Online Quize",
    description:
      "Motivate every student to mastery with easy-to-customize content plus tools for inclusive assessment, instruction, and practice.",
    location: "Online",
    route: "/page_of_quize",
  },
];

const initData = sliderData[0];
export default Home;
