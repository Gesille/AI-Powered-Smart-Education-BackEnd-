/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FC, useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Button, Modal } from "@mui/material";
import { AiOutlineDelete, AiOutlineMail } from "react-icons/ai";
import { useTheme } from "next-themes";
import toast from "react-hot-toast";
import Loader from "@/pages/Loader/Loader";
import { format } from "timeago.js";
import { useDeleteUserMutation, useGetAllUsersQuery, useUpdateUserRoleMutation } from "@/redux/features/user/userApi";

type Props = {
  isTeam: boolean;
};

const AllCourses: FC<Props> = ({ isTeam }) => {
  const { theme, setTheme } = useTheme();
  const [active, setActive] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("admin");
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState("");
    const [updateUserRole, { error: updateError, isSuccess }] =
  useUpdateUserRoleMutation();

    const [deleteUser, { isSuccess: deleteSuccess, error: deleteError }] =
      useDeleteUserMutation({});

    useEffect(() => {
      if (updateError) {
        if ("data" in updateError) {
          const errorMessage = updateError as any;
          toast.error(errorMessage.data.message);
        }
      }
      if (isSuccess) {
        refetch();
        toast.success("User role updated successfully!");
        setActive(false);
      }
      if (deleteSuccess) {
        refetch();
        toast.success("Delete user successfully!");
        setOpen(false);
      }
      if (deleteError) {
        if ("data" in deleteError) {
          const errorMessage = deleteError as any;
          toast.error(errorMessage.data.message);
        }
      }
    }, [updateError, isSuccess,deleteSuccess,deleteError]);

  const { isLoading, data, refetch } = useGetAllUsersQuery(
    {},
    { refetchOnMountOrArgChange: true }
  );
  const columns = [
    { field: "id", headerName: "ID", flex: 0.3 },
    { field: "name", headerName: "Name", flex: 0.5 },
    { field: "email", headerName: "Email", flex: 0.5 },
    { field: "role", headerName: "Role", flex: 0.5 },
    { field: "courses", headerName: "Purchased Courses", flex: 0.5 },
    { field: "created_at", headerName: "Joined At", flex: 0.5 },

    {
      field: " ",
      headerName: "Delete",
      flex: 0.2,
      renderCell: (params: any) => {
        return (
          <>
            <Button
              onClick={() => {
                setOpen(!open);
                setUserId(params.row.id);
              }}
            >
              <AiOutlineDelete className="text-black" size={20} />
            </Button>
          </>
        );
      },
    },

    {
      field: "  ",
      headerName: "Email",
      flex: 0.2,
      renderCell: (params: any) => {
        return (
          <>
            <a href={`mailto:${params.row.email}`}>
              <AiOutlineMail className="text-black m-4" size={20} />
            </a>
          </>
        );
      },
    },
  ];




  const rows: any = [];

  if (isTeam) {
    const newData =
      data && data.users.filter((item: any) => item.role === "admin");
    newData &&
      newData.forEach((item: any) => {
        rows.push({
          id: item._id,
          name: item.name,
          email: item.email,
          role: item.role,
          courses: item.courses.length,
          created_at: format(item.createdAt),
        });
      });
  } else {
    data &&
      data.users.forEach((item: any) => {
        rows.push({
          id: item._id,
          name: item.name,
          email: item.email,
          role: item.role,
          courses: item.courses.length,
          created_at: format(item.createdAt),
        });
      });
  }

  const handleSubmit = async () => {
     await updateUserRole ({email,role});
  }
  const handleDelete = async () => {
    const id = userId;
        await deleteUser(id);
  }

  return (
    <div className="mt-[120px]">
      {isLoading ? (
        <Loader />
      ) : (
        <Box m="20px">
          {isTeam && (
            <div className="w-full flex justify-end">
              <div
                className="flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer bg-[#ff5500] min-h-[45px] w-[200px] text-[16px] h-[35px] font-serif font-semibold"
                onClick={() => setActive(!active)}
              >
                Add New Member
              </div>
            </div>
          )}
          <Box
            m="40px 0 0 0"
            height="80vh"
            sx={{
              "& .MuiDataGrid-root": {
                border: "none",
                outline: "none",
              },
              "& .css-pqjvzy-MuiSvgIcon-root-MuiSelect-icon": {
                color: "darkblue",
              },
              "& .MuiDataGrid-sortIcon": {
                color: "darkblue",
              },
              "& .MuiDataGrid-row": {
                color: "black",
                borderBottom: "1px solid #ffffff30 !important",
              },
              "& .MuiTablePagination-root": {
                color: "darkblue",
              },
              "& .MuiDataGrid-cell": {
                borderBottom: "none",
              },
              "& .name-column--cell": {
                color: "darkblue",
              },
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#84a2ab",
                borderBottom: "none",
                color: "black",
              },
              "& .MuiDataGrid-virtualScroller": {
                backgroundColor: "#99d1e0",
              },
              "& .MuiDataGrid-footerContainer": {
                color: "darkblue",
                borderTop: "none",
                backgroundColor: "#84a2ab",
              },
              "& .MuiCheckbox-root": {
                color: "#b7ebde !important",
              },
              "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
                color: `black  !important`,
              },
            }}
          >
            <DataGrid checkboxSelection rows={rows} columns={columns} />
          </Box>
          {active && (
            <Modal
              open={active}
              onClose={() => setActive(!active)}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[450px] bg-slate-500 rounded-[8px] shadow p-4 outline-none">
                <h1 className="text-[25px] text-black dark:text-black font-[500] font-Poppins text-center py-2">
                  Add New Member
                </h1>
                <div className="mt-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email..."
                    className="w-full text-black dark:text-black bg-transparent border rounded h-[40px] px-2 outline-none mt-[10px] font-serif"
                  />
                  <select
                    name=""
                    id=""
                    className="w-full text-black dark:text-black bg-transparent border rounded h-[40px] px-2 outline-none mt-6 font-serif"
                  >
                    <option value="admin">Admin</option>
                    <option value="user">User</option>
                  </select>
                  <br />
                  <div className="flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer bg-[#2190ff] min-h-[45px] w-full text-[16px] font-sans font-semibold my-6 h-[30px]"
                  onClick={handleSubmit}
                  >
                    Submit

                  </div>
                </div>
              </Box>
            </Modal>
          )}

          {
            open && (
                <Modal
              open={open}
              onClose={() => setOpen(!open)}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[450px] bg-slate-500 rounded-[8px] shadow p-4 outline-none">
                <h1 className="text-[25px] text-black dark:text-black font-[500] font-Poppins text-center py-2">
                  Are you sure you want to delete this user?
                </h1>
                <div className="flex w-full items-center justify-between mb-6 mt-4">
                    <div className="flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer bg-[#57c7a3] min-h-[45px] w-[120px] h-[30px] text-[16px] font-sans font-semibold"
                    onClick={() => setOpen(!open)}
                    >
                        Cancel

                    </div>
                    <div className="flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer bg-[#d63f3f] min-h-[45px] w-[120px] h-[30px] text-[16px] font-sans font-semibold"
                    onClick={handleDelete}
                    >
                        Delete

                    </div>


                </div>
                
              </Box>
            </Modal>
            )
          }
        </Box>
      )}
    </div>
  );
};

export default AllCourses;
