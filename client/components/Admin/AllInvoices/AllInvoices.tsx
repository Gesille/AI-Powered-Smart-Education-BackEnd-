/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Box, Card, CardContent, Typography, Grid } from "@mui/material";
import { useGetAllOrdersQuery } from "@/redux/features/orders/ordersApi";
import { format } from "timeago.js";
import { useGetAllUsersQuery } from "@/redux/features/user/userApi";
import { useGetAllCoursesQuery } from "@/redux/features/courses/coursesApi";
import { AiOutlineMail } from "react-icons/ai";
import Loader from "@/pages/Loader/Loader";

type Props = {
  isDashboard?: boolean;
};

const AllInvoices = ({ isDashboard }: Props) => {
  const { isLoading, data: ordersData } = useGetAllOrdersQuery({});
  const { data: usersData } = useGetAllUsersQuery({});
  const { data: coursesData } = useGetAllCoursesQuery({});
  const [orderData, setOrderData] = useState<any>([]);

  useEffect(() => {
    // التحقق من توفر البيانات المطلوبة
    if (ordersData && usersData && coursesData) {
      const tempOrders = ordersData.orders.map((order: any) => {
        const user = usersData.users.find((user: any) => user._id === order.userId);
        const course = coursesData.courses.find((course: any) => course._id === order.courseId);
        
        return {
          ...order,
          userName: user ? user.name : "Unknown",
          userEmail: user ? user.email : "No Email",
          title: course ? course.name : "Course Not Found",
          price: course ? "$" + course.price : "N/A",
          createdAt: order.createdAt,
        };
      });
      setOrderData(tempOrders);
    }
  }, [ordersData, usersData, coursesData]);

  const rows = orderData.map((item: any) => ({
    id: item._id,
    userName: item.userName,
    userEmail: item.userEmail,
    title: item.title,
    price: item.price,
    created_at: format(item.createdAt),
  }));

  const columns: any = [
    { field: "id", headerName: "ID", flex: 0.3 },
    { field: "userName", headerName: "Name", flex: 1 },
    ...(isDashboard
      ? []
      : [
          { field: "userEmail", headerName: "Email", flex: 1 },
          { field: "title", headerName: "Course Title", flex: 1 },
        ]),
    { field: "price", headerName: "Price", flex: 0.5 },
    { field: "created_at", headerName: "Created At", flex: 0.5 },
    {
      field: " ",
      headerName: "Email",
      flex: 0.2,
      renderCell: (params: any) => {
        return (
          <a href={`mailto:${params.row.userEmail}`}>
            <AiOutlineMail className="text-black" size={20} />
          </a>
        );
      },
    },
  ];

  return (
    <Box p={4} bgcolor="#f5f5f5" minHeight="100vh" minWidth="40px">
      {isLoading ? (
        <Loader />
      ) : (
        <Box display="flex" flexDirection="column" alignItems="center">
          <Typography variant="h4" gutterBottom color="primary">
            All Invoices
          </Typography>
          <Grid container spacing={3} mb={4}>
            <Grid item xs={12} sm={6} md={6}>
              <Card sx={{ bgcolor: "#e0f7fa", height: 150 }}>
                <CardContent>
                  <Typography variant="h6">Total Orders</Typography>
                  <Typography variant="h4">{rows.length}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <Card sx={{ bgcolor: "#ffe0b2", height: 150 }}>
                <CardContent>
                  <Typography variant="h6">Total Revenue</Typography>
                  <Typography variant="h4">
                     8346
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
          
          <Box width="100%" height="60vh" bgcolor="white" borderRadius={2} overflow="hidden">
            <DataGrid
              checkboxSelection={!isDashboard}
              rows={rows}
              columns={columns}
              slots={isDashboard ? {} : {toolbar: GridToolbar}}
              sx={{
                "& .MuiDataGrid-columnHeaders": {
                  backgroundColor: "#0288d1",
                  color: "black",
                },
                "& .MuiDataGrid-row": {
                  bgcolor: "#e3f2fd",
                },
                "& .MuiDataGrid-footerContainer": {
                  bgcolor: "#0288d1",
                  color: "white",
                },
              }}
            />
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default AllInvoices;
