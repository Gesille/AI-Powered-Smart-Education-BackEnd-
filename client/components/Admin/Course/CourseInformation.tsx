/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useGetHeroDataQuery } from "@/redux/features/layout/layoutApi";
import React, { FC, useEffect, useState } from "react";

type Props = {
  courseInfo: any;
  setCourseInfo: (courseInfo: any) => void;
  active: number;
  setActive: (active: number) => void;
};

const CourseInformation: FC<Props> = ({
  courseInfo,
  setCourseInfo,
  active,
  setActive,
}) => {
  const [dragging, setDragging] = useState(false);
  const { data } = useGetHeroDataQuery("Categories", {});
  const [categories,setCategories] = useState([]);

  useEffect(() => {
    if(data) {
      setCategories(data.layout.categories);
    }

},[data])
  const handleSubmit = (e: any) => {
    e.preventDefault();
    setActive(active + 1);
  };

  const handleFileChange = (e: any) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        if (reader.readyState === 2) {
          setCourseInfo({ ...courseInfo, thumbnail: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrageOver = (e: any) => {
    e.prevenrDefault();
    setDragging(true);
  };

  const handleDrageLeave = (e: any) => {
    e.prevenrDefault();
    setDragging(false);
  };

  const handleDrop = (e: any) => {
    e.prevenrDefault();
    setDragging(true);
    const file = e.dataTransfer.files?.[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setCourseInfo({ ...courseInfo, thumbnail: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-[80%] m-auto mt-10">
      <form
        onSubmit={handleSubmit}
        className="text-[16px] font-Poppins  text-black"
      >
        <div>
          <label htmlFor="" className="font-bold text-[#6f42f5]">
            Course Name
          </label>
          <input
            type="name"
            name=""
            required
            value={courseInfo.name}
            onChange={(e: any) =>
              setCourseInfo({ ...courseInfo, name: e.target.value })
            }
            id="name"
            placeholder="Beautiful LMS Platform with us"
            className="w-full text-black  bg-transparent border border-[#6f42f5] rounded h-[40px] px-2 outline-none mt-[10px] font-serif"
          />
        </div>
        <br />
        <div className="mb-5">
          <label className="text-[16px] font-Poppins font-bold text-[#6f42f5] ">
            Course Description
          </label>
          <textarea
            name=""
            id=""
            cols={30}
            rows={8}
            placeholder="Write something amazing..."
            className="w-full text-black  bg-transparent border border-[#6f42f5] rounded  px-2 outline-none mt-[10px] font-serif !h-min !py-2"
            value={courseInfo.description}
            onChange={(e: any) =>
              setCourseInfo({ ...courseInfo, description: e.target.value })
            }
          ></textarea>
        </div>

        <div className="w-full flex justify-between">
          <div className="w-[45%]">
            <label className="text-[16px] font-Poppins font-bold text-[#6f42f5]">
              Course Price
            </label>
            <input
              type="number"
              name=""
              required
              value={courseInfo.price}
              onChange={(e: any) =>
                setCourseInfo({ ...courseInfo, price: e.target.value })
              }
              id="price"
              placeholder="29"
              className="w-full text-black  bg-transparent border border-[#6f42f5] rounded h-[40px] px-2 outline-none mt-[10px] font-serif"
            />
          </div>
          <div className="w-[50%]">
            <label className="text-[16px] font-Poppins font-bold text-[#6f42f5] w-[50%]">
              Estimated Price(optional)
            </label>
            <input
              type="number"
              name=""
              value={courseInfo.estimatedPrice}
              onChange={(e: any) =>
                setCourseInfo({ ...courseInfo, estimatedPrice: e.target.value })
              }
              id="price"
              placeholder="79"
              className="w-full text-black  bg-transparent border border-[#6f42f5] rounded h-[40px] px-2 outline-none mt-[10px] font-serif"
            />
          </div>
        </div>
        <br />
        <div className="w-full flex justify-between">
          <div className="w-[45%]">
            <label
              className="text-[16px] font-Poppins font-bold text-[#6f42f5]"
              htmlFor="email"
            >
              Course Tags
            </label>
            <input
              type="text"
              required
              name=""
              value={courseInfo.tags}
              onChange={(e: any) =>
                setCourseInfo({ ...courseInfo, tags: e.target.value })
              }
              id="tags"
              placeholder="Nextjs 13 ,LMS, tailwind, 3DMAX, Socket ,Autocade"
              className="w-full text-black  bg-transparent border border-[#6f42f5] rounded h-[40px] px-2 outline-none mt-[10px] font-serif"
              
            />
          </div>
          <div className="w-[50%]">
            <label className="text-[16px] font-Poppins font-bold text-[#6f42f5] w-[50%]">
              Course Categories
            </label>
            <select name="" id="" className="w-full text-black  bg-transparent border border-[#6f42f5] rounded h-[40px] px-2 outline-none mt-[10px] font-serif"
            value={courseInfo.category}
            onChange={(e:any) => setCourseInfo({...courseInfo,category:e.target.value})}
            >
              <option value="">Select Category</option>
              {categories.map((item: any) => (
                <option value={item._id} key={item._id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <br />
        <div className="w-full flex justify-between">
          <div className="w-[45%]">
            <label className="text-[16px] font-Poppins font-bold text-[#6f42f5]">
              Course Level
            </label>
            <input
              type="text"
              required
              name=""
              value={courseInfo.level}
              onChange={(e: any) =>
                setCourseInfo({ ...courseInfo, level: e.target.value })
              }
              id="level"
              placeholder="Beginner/Intermediate/Expert"
              className="w-full text-black  bg-transparent border border-[#6f42f5] rounded h-[40px] px-2 outline-none mt-[10px] font-serif"
            />
          </div>
          <div className="w-[50%]">
            <label className="text-[16px] font-Poppins font-bold text-[#6f42f5] w-[50%]">
              Demo Url
            </label>
            <input
              type="text"
              name=""
              required
              value={courseInfo.demoUrl}
              onChange={(e: any) =>
                setCourseInfo({ ...courseInfo, demoUrl: e.target.value })
              }
              id="demoUrl"
              placeholder="eer74fd"
              className="w-full text-black  bg-transparent border border-[#6f42f5] rounded h-[40px] px-2 outline-none mt-[10px] font-serif"
            />
          </div>
        </div>
        <br />
        <div className="w-full">
          <input
            type="file"
            accept="image/*"
            id="file"
            className="hidden "
            onChange={handleFileChange}
          />
          <label
            htmlFor="file"
            className={`w-full min-h-[10vh] border-[#6f42f5] p-3 border flex items-center justify-center ${
              dragging ? "bg-blue-500" : "bg-transparent"
            }`}
            onDragOver={handleDrageOver}
            onDragLeave={handleDrageLeave}
            onDrag={handleDrop}
          >
            {courseInfo.thumbnail ? (
              <img
                src={courseInfo.thumbnail}
                alt=""
                className="max-h-full w-full object-cover"
              />
            ) : (
              <span className=" font-semibold text-[#1a1d74]">
                Drag and drop your thumbnail here or click to browse
              </span>
            )}
          </label>
        </div>
        <br />
        <div className="w-full flex items-center justify-end">
          <input
            type="submit"
            value="Next"
            className="w-full 800px:w-[180px] h-[40px] bg-[#37a39a] text-center text-black font-bold rounded mt-8 cursor-pointer "
          />
        </div>
        <br />
        <br />
      </form>
    </div>
  );
};

export default CourseInformation;
