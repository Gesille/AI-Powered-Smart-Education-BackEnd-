/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { FC, useRef, useState,useEffect } from "react";
import { toast } from "react-hot-toast";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import Login from "./Login";
import {useSelector} from 'react-redux';
import { useActivationMutation } from "@/redux/features/auth/authApi";


type Props = {
  setRoute: (route: string) => void;
};

type VerifyNumber = {
  "0": string;
  "1": string;
  "2": string;
  "3": string;
};

const Verification: FC<Props> = ({ setRoute }) => {
    const {token} = useSelector((state:any)=>state.auth);
    const [activation,{isSuccess,error}] = useActivationMutation();
  const [invalidError, setInvalidError] = useState<boolean>(false);

useEffect(() =>{
    if(isSuccess){
        toast.success("Account activated successfully");
        setRoute("Login");
    };
    if(error){
        if("data" in error){
            const errorData = error as any;
            toast.error(errorData.data.message);
            setInvalidError(true);
        }else{
            console.log("An error occured");
        }
    }
// eslint-disable-next-line react-hooks/exhaustive-deps
},[isSuccess,error]);

  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];
  const [verifyNumber, setVerifyNumber] = useState<VerifyNumber>({
    0: "",
    1: "",
    2: "",
    3: "",
  });

  const verificationHandler = async () => {
    const verificationNumber = Object.values(verifyNumber).join("");
    if(verificationNumber.length !==4){
        setInvalidError(true);
        return;
    }
    await activation({
        activation_token: token,
        activation_code : verificationNumber
    });
  };

  const handleInputChange = (index: number, value: string) => {
    setInvalidError(false);
    const newVerifyNumber = { ...verifyNumber, [index]: value };
    setVerifyNumber(newVerifyNumber);

    if (value === "" && index > 0) {
      inputRefs[index - 1].current?.focus();
    } else if (value.length === 1 && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };
  return (
    <div className="flex justify-center items-center ">
      <div className="rounded-lg shadow-md p-4 w-[400px] mx-auto">
        <h1 className="text-[25px] text-black dark:text-black font-[500] font-Poppins text-center py-2">
          Verify Your Account
        </h1>
        
        <div className="w-full flex items-center justify-center mt-2">
          <div className="w-[80px] h-[80px] rounded-full bg-[#497DF2] flex items-center justify-center">
              <VscWorkspaceTrusted size={40} />
          </div>
        </div>
        <br />
        <br />
        <div className="m-auto flex items-center justify-around">
          {Object.keys(verifyNumber).map((key,index)=>(
            <input 
            type="number"
            key={key}
            ref={inputRefs[index]}
            className={`w-[65px] h-[65px] bg-transparent border-[3px] rounded-[10px] flex items-center text-black dark:text-slate-800 justify-center text-[18px] font-serif outline-none text-center ${
                invalidError
                ? "shake border-red-500"
                : "dark: border-gray-600 border-[#0000004a]"
            } `}
            placeholder=""
            maxLength={1}
            value={verifyNumber[key as keyof VerifyNumber]}
            onChange={(e) =>handleInputChange(index, e.target.value)}
            />
          ))}
        </div>
        <br />
        <br />
        <div className="w-full flex justify-center">
            <button className={`flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer bg-[#2190ff] min-h-[45px] w-full text-[16px] font-serif font-semibold`}
            onClick={verificationHandler}
            >
                Verify OTP

            </button>

        </div>
        <br />
        <h5 className="text-center pt-4 font-serif text-[14px] text-black dark:text-pink-800">
            Go back to sign in?
            <span className="text-[#2190ff] pl-1 cursor-pointer" onClick={() => setRoute("Login")}>
                Sign In

            </span>
        </h5>
      </div>
    </div>
  );
};

export default Verification;
