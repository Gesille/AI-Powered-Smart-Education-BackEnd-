/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FC } from "react";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import toast from 'react-hot-toast';


type Props = {
  benefits: { title: string }[];
  setBenefits: (benefits: { title: string }[]) => void;
  prerequisities: { title: string }[];
  setPrerequisites: (prerequisities: { title: string }[]) => void;
  active: number;
  setActive: (active: number) => void;
};

const CourseData: FC<Props> = ({
  benefits,
  setBenefits,
  prerequisities,
  setPrerequisites,
  active,
  setActive,
  
}) => {
  const handleBenefitChange = (index: number, value: any) => {
    const updateBenefits = [...benefits];
    updateBenefits[index].title = value;
    setBenefits(updateBenefits);
  };

  const handleAddBenefit = () => {
    setBenefits([...benefits, { title: "" }]);
  };

  const handleprerequisitiesChange = (index: number, value: any) => {
    const updateprerequisities = [...prerequisities];
    updateprerequisities[index].title = value;
    setPrerequisites(updateprerequisities);
  };

  const handleAddPrerequisites = () => {
    setPrerequisites([...prerequisities, { title: "" }]);
  };

  const PrevButton = () => {
    setActive(active -1 );
  }
  const handleOptions = () => {
    if(benefits[benefits.length -1]?.title !=="" &&  prerequisities[prerequisities.length -1]?.title !==""){
        setActive(active + 1);
    }else{
        toast.error("Please fill th fields for go to next!")
    }

  } 


  return (
    <div className="w-[80%] m-auto mt-24 block">
      <div>
        <label
          className="text-[20px] font-Poppins font-bold text-[#6f42f5]"
          htmlFor="email"
        >
          What are the benefits of this course?
        </label>
        <br />
        {benefits.map((benefit: any, index: number) => (
          <input
            type="text"
            key={index}
            value={benefit.title}
            name="Benefit"
            placeholder="You will be able to built a full project Now!"
            required
            className="my-2 w-full text-black  bg-transparent border border-[#6f42f5] rounded h-[40px] px-2 outline-none mt-[10px] font-serif"
            onChange={(e) => handleBenefitChange(index, e.target.value)}
          />
        ))}
        <AddCircleIcon
          style={{ margin: "10px 0px", cursor: "pointer", width: "30px" }}
          onClick={handleAddBenefit}
        />
      </div>
      <div>
        <label
          className="text-[20px] font-Poppins font-bold text-[#6f42f5]"
          htmlFor="email"
        >
          What are the prerequisites for starting this course
        </label>
        <br />
        {prerequisities.map((prerequisities: any, index: number) => (
          <input
            type="text"
            key={index}
            value={prerequisities.title}
            name="prerequisities"
            placeholder="You need basic knowledge of all  the above topics"

            required
            className="my-2 w-full text-black  bg-transparent border border-[#6f42f5] rounded h-[40px] px-2 outline-none mt-[10px] font-serif"
            onChange={(e) => handleprerequisitiesChange(index, e.target.value)}
          />
        ))}
        <AddCircleIcon
          style={{ margin: "10px 0px", cursor: "pointer", width: "30px" }}
          onClick={handleAddPrerequisites}
        />
      </div>
      <div className="w-full flex items-center justify-between">
        <div className="w-[200px]  flex items-center justify-center h-[40px] bg-[#37a39a] text-center text-black rounded mt-8 cursor-pointer"
        onClick={() => PrevButton()}
        >
            Perv

        </div>
        <div className="w-[200px] flex items-center justify-center h-[40px] bg-[#37a39a] text-center text-black rounded mt-8 cursor-pointer"
        onClick={() => handleOptions()}
        >
            Next

        </div>

      </div>
    </div>
  );
};

export default CourseData;
