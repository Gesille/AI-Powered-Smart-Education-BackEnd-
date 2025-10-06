/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable jsx-a11y/role-supports-aria-props */

import { useUpdatePasswordMutation } from "@/redux/features/user/userApi";
import React, { FC, useState ,useEffect} from "react";
import toast from "react-hot-toast";
type Props = {};

const ChangePassword: FC<Props> = (props) => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [updatePassword, { isSuccess, error }] = useUpdatePasswordMutation();
  const passwordChangeHandler = async (e: any) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Password do not match");
    } else {
      await updatePassword({ oldPassword, newPassword });
    }
  };

  useEffect(() =>{
    if(isSuccess){
        toast.success("Password changed successfully");
    }
    if(error){
        if("data" in error){
            const errorData = error as any;
            toast.error(errorData.data.message);
        }
    }
  },[isSuccess,error])

  return (
    <div className="w-full pl-7 px-2 800px:px-5 800px:pl-0">
      <h1 className="block text-[25px] 800px:text-[30px] font-serif text-center font-[500] text-[#0b0b0b] pb-2">
        Change Password
      </h1>
      <div className="w-full flex justify-center">
        <form
          aria-required
          onSubmit={passwordChangeHandler}
          className="flex flex-col items-center"
        >
          <div className="w-[100%] 800px:w-[60%] mt-5">
            <label className="block pb-2 font-bold">Enter Your Old Password</label>
            <input
              type="password"
              className=" border-[#cf0e9f] text-black bg-transparent border rounded h-[40px] px-2 outline-none mt-[10px] font-serif !w-[95%] mb-4 800px:mb-0"
              required
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />
          </div>
          <div className="w-[100%] 800px:w-[60%] mt-2">
            <label className="block pb-2 font-bold">Enter Your New Password</label>
            <input
              type="password"
              className="border-[#cf0e9f] text-black dark:text-black bg-transparent border rounded h-[40px] px-2 outline-none mt-[10px] font-serif !w-[95%] mb-4 800px:mb-0"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
          <div className="w-[100%] 800px:w-[60%] mt-2">
            <label className="block pb-2 font-bold">Enter Your Confirm Password</label>
            <input
              type="password"
              className="border-[#cf0e9f] text-black dark:text-black bg-transparent border rounded h-[40px] px-2 outline-none mt-[10px] font-serif !w-[95%] mb-4 800px:mb-0"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <input
              className={`w-[400px] 800px:w-[250px] h-[40px] border border-[#37a39a] text-center  text-[#9003fc] font-bold rounded-[3px] mt-8 cursor-pointer`}
              required
              value="Update"
              type="submit"
            />
          </div>
        </form>
      </div>
    </div>
  );
};
export default ChangePassword;
