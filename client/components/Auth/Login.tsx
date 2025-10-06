/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { FC, useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  AiOutlineEye,
  AiOutlineEyeInvisible,
  AiFillGithub,
} from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import {useLoginMutation} from '@/redux/features/auth/authApi';
import toast from "react-hot-toast";
import {getSession, signIn} from 'next-auth/react';


type Props = {
  setRoute: (route: string) => void;
  setOpen: (open: boolean) => void;
  refetch?:any
};

const schema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid Email!")
    .required("Please enter your email!"),
  password: Yup.string().required("Please enter your password!").min(6),
});

const Login: FC<Props> = ({setRoute,setOpen,refetch}) => {
  const [show, setShow] = useState<boolean>(false);
  const [login,{isSuccess,error}] = useLoginMutation();
  


  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: schema,
    onSubmit: async ({ email, password }) => {
        await login({email,password})
        
    },
  });
  useEffect(() => {
    if(isSuccess){
      toast.success("Login Successfully");
      getSession().then(() => {
        setOpen(false);
        refetch(); 
      })
      
    }
    if(error){
      if("data" in error){
        const errorData = error as any;
        toast.error(errorData.data.message);
    }
    }
  },[isSuccess,error]);

  const { errors, touched, values, handleChange, handleSubmit } = formik;
  return (
    <div className="flex justify-center items-center ">
      <div className=" rounded-lg shadow-md p-4 w-[400px] ">
        <h1 className="text-[25px]  text-black font-[500] font-Poppins text-center py-2">
          Login With Our Tour
        </h1>
        <form onSubmit={handleSubmit}>
          <label
            className="text-[16px] font-Poppins text-black dark:text-black"
            htmlFor="email"
          >
            Enter your Email  
          </label>
          <input
            type="email"
            name=""
            value={values.email}
            onChange={handleChange}
            id="email"
            placeholder="loginmail@gmail.com"
            className={`${errors.email && "border-red-500"} w-full text-black dark:text-black bg-transparent border rounded h-[40px] px-2 outline-none mt-[10px] font-serif`}
          ></input>
          {errors.email && touched.email && (
            <span className="text-red-500 pt-2 block">{errors.email}</span>
          )}
          <div className="w-full mt-5 relative mb-1">
            <label
              className="text-[16px] font-Poppins text-black dark:text-black"
              htmlFor="email"
            >
              Enter your Password
            </label>
            <input
              type={!show ? "password" : "text"}
              name="password"
              value={values.password}
              onChange={handleChange}
              id="password"
              placeholder="password!@%"
              className={`${errors.password && "border-red-500"} w-full text-black dark:text-black bg-transparent border rounded h-[40px] px-2 outline-none mt-[10px] font-serif`}
            />
            {
                !show ? (
                    <AiOutlineEyeInvisible
                    className="absolute bottom-3 right-2 z-1 cursor-pointer"
                    size={20}
                    onClick={() => setShow(true)}

                    />
                ):(
                    <AiOutlineEye
                    className="absolute bottom-3 right-2 z-1 cursor-pointer"
                    size={20}
                    onClick={() => setShow(false)}

                    />

                )
            }
            {errors.password && touched.password && (
            <span className="text-red-500 pt-2 block">{errors.password}</span>
          )}
          </div>
          <div className="w-full mt-5">
            <input 
            type="submit"
            value="Login"
            className={`flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer bg-[#2190ff] min-h-[45px] w-full text-[16px] font-sans font-semibold`}
             />

          </div>
          <br />
          <h5 className="text-center pt-4 font-serif text-[14px] text-black dark:text-zinc-700">
            Or Join With
          </h5>
          <div className="flex items-center justify-center my-3">
            <FcGoogle size={30} className="cursor-pointer mr-2"
            onClick={() => signIn("google")}
            />
            <AiFillGithub size={30} className="cursor-pointer ml-2" 
            onClick={() => signIn("github")}
            />

          </div>
          <h5 className="text-center pt-4 font-serif text-[14px]">
                Do not have an Account?{" "}
                <span className="text-[#2190ff] pl-1 cursor-pointer" 
                onClick={() =>setRoute("Sign-Up")}
                >
                    Sign up
                    
                </span>
          </h5>
        </form>
        <br />
      </div>
    </div>
  );
};

export default Login;
