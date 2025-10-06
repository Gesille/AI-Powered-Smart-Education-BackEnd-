/* eslint-disable @typescript-eslint/no-unused-vars */


import React from "react";
import useGlobalContextProvider from "../../ContextApi";
import { useRouter } from "next/router";



const ProjectCard = () => {
  const { allQuizzes = [], userObject, isLoadingObject } = useGlobalContextProvider();
  const router = useRouter();
  const { isLoading } = isLoadingObject;
  return (
    <div className="relative overflow-hidden rounded-lg shadow-lg border border-[#2A0E61]">
    

      
    </div>
  );
};

export default ProjectCard;
