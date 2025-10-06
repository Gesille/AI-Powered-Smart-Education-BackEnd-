/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FC, useEffect, useState } from "react";
import UserAnalytics from "../Analytics/UserAnalytics";
import { BiBorderLeft } from "react-icons/bi";
import { PiUsersFourLight } from "react-icons/pi";
import { Box, CircularProgress, Modal } from "@mui/material";
import OrdersAnalytics from "../Analytics/OrdersAnalytics";
import AllInvoices from "@/pages/AllInvoices";
import {
  useGetAllAnalyticsbooksQuery,
  useGetOrdersAnalyticesQuery,
  useGetUsersAnalyticesQuery,
  useGetAllAnalyticspostQuery,
  useGetAllAnalyticsquizeQuery,
} from "@/redux/features/analytics/analyticsApi";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, LineChart, XAxis, YAxis, Line, PolarGrid, Radar, RadarChart, PolarAngleAxis, PolarRadiusAxis } from "recharts"; // تحسين استيراد Recharts
import { useAnalyzeOrdersQuery } from "@/redux/features/orderbook/ordersbookApi";
import { useDeletePostMutation, useGetPostsQuery } from "@/redux/features/post/postApi";
import toast from "react-hot-toast";

type Props = {
  open?: boolean;
  value?: number;
};



const CircularProgressWithLabel: FC<Props> = ({ open, value }) => {
  return (
    <Box sx={{ position: "relative", display: "inline-flex" }}>
      <CircularProgress
        variant="determinate"
        value={value}
        size={45}
        color={value && value > 99 ? "info" : "error"}
        thickness={4}
        style={{ zIndex: open ? -1 : 1 }}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: "absolute",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      ></Box>
    </Box>
  );
};



const DashboardWidget: FC<Props> = ({ open }) => {
  const { data: analyticsData } = useGetAllAnalyticsbooksQuery({});
  const { data, isLoading } = useGetUsersAnalyticesQuery({});
  const { data: ordersData, isLoading: ordersLoading } = useGetOrdersAnalyticesQuery({});
  const { data: ordersChartData } = useAnalyzeOrdersQuery({});
  const { data: postsData, isLoading: postsLoading, refetch } = useGetPostsQuery({ page: 1, limit: 5 });
  const [deletePost] = useDeletePostMutation(); 
  const { data: postsAnalytics } = useGetAllAnalyticspostQuery({});
  
  const [ordersComparePercentenge, setOrdersComparePercentenge] = useState<any>();
  const [userComparePercentenge, setuserComparePercentenge] = useState<any>();
  const [openModal, setOpenModal] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const { data: quizAnalyticsData, isLoading: quizLoading } = useGetAllAnalyticsquizeQuery({}); // استخدام دالة getAllAnalyticsquize
  const [quizStats, setQuizStats] = useState<any[]>([]);
  const getPercentage = (value:number):number => {
    if (value <= 20) {
      return (value / 20) * 25; // 0-20 => 0-25%
    } else if (value <= 40) {
      return ((value - 20) / 20) * 25 + 25; // 20-40 => 25-50%
    } else if (value <= 75) {
      return ((value - 40) / 35) * 25 + 50; // 40-75 => 50-75%
    } else {
      return ((value - 75) / 25) * 25 + 75; // 75-100 => 75-100%
    }
  };
  const modifiedQuizStats = quizStats.map(stat => ({
    ...stat,
    totalQuizzes: getPercentage(stat.totalQuizzes), // تحويل الكويزات إلى نسبة مئوية
  }));
  useEffect(() => {
    if (!quizLoading && quizAnalyticsData) {
      setQuizStats(quizAnalyticsData.data.last12MonthsStats || []); // هنا نستخدم `quizAnalyticsData.data.last12MonthsStats`
    }
  }, [quizLoading, quizAnalyticsData]);
  
  
  useEffect(() => {
    if (isLoading && ordersLoading) {
      return;
    } else {
      if (data && ordersData) {
        const usersLastTwoMonths = data.users.last12Months.slice(-2);
        const ordersLastTwoMonths = ordersData.orders.last12Months.slice(-2);

        if (usersLastTwoMonths.length === 2 && ordersLastTwoMonths.length === 2) {
          const usersCurrentMonth = usersLastTwoMonths[1].count;
          const usersPreviousMonth = usersLastTwoMonths[0].count;
          const ordersCurrentMonth = ordersLastTwoMonths[1].count;
          const ordersPreviousMonth = ordersLastTwoMonths[0].count;

          const usersPercentChange =
            usersPreviousMonth !== 0
              ? ((usersCurrentMonth - usersPreviousMonth) / usersPreviousMonth) * 100
              : 100;
          const ordersPercentChange =
            ordersPreviousMonth !== 0
              ? ((ordersCurrentMonth - ordersPreviousMonth) / ordersPreviousMonth) * 100
              : 100;

          setuserComparePercentenge({
            currentMonth: usersCurrentMonth,
            previousMonth: usersPreviousMonth,
            percentChange: usersPercentChange,
          });

          setOrdersComparePercentenge({
            currentMonth: ordersCurrentMonth,
            previousMonth: ordersPreviousMonth,
            percentChange: ordersPercentChange,
          });
        }
      }
    }
  }, [isLoading, ordersLoading, data, ordersData]);

  const handleDelete = (postId: string) => {
    setSelectedPostId(postId);
    setOpenModal(true);
  };
  const confirmDelete = () => {
    if (selectedPostId) {
      deletePost(selectedPostId)
        .unwrap()
        .then(() => {
          refetch();
          toast.success("Post deleted successfully");
        })
        .catch((err) => {
          toast.error("Failed to delete post: " + err);
        })
        .finally(() => {
          setOpenModal(false);
          setSelectedPostId(null);
        });
    }
  };

  

  return (
    <div className="mt-[30px] min-h-screen">
      <div className="grid grid-cols-[75%,25%]">
        <div className="p-8">
          <UserAnalytics isDashboard={true} />
        </div>
        <div className="pt-[80px] pr-8">
          <div className="w-full bg-[#d7359c] rounded-sm shadow">
            <div className="flex items-center p-5 justify-between">
              <div>
                <BiBorderLeft className="text-[#45CBA0] text-[30px]" />
                <h5 className="pt-2 font-serif text-[#fff] text-[20px]">
                  {ordersComparePercentenge?.currentMonth}
                </h5>
                <h5 className="py-2 font-serif text-[#45CBA0] text-[20px] font-[400]">
                  Sales Obtained
                </h5>
              </div>
              <div>
                <CircularProgressWithLabel
                  value={ordersComparePercentenge?.percentChange > 0 ? 100 : 0}
                  open={open}
                />
                <h5 className="text-center pt-4">
                  {ordersComparePercentenge?.percentChange !== Infinity &&
                  ordersComparePercentenge?.percentChange !== -Infinity
                    ? ordersComparePercentenge?.percentChange > 0
                      ? "+" + ordersComparePercentenge?.percentChange.toFixed(2)
                      : "-" + ordersComparePercentenge?.percentChange.toFixed(2)
                    : "N/A"}
                  %
                </h5>
              </div>
            </div>
          </div>
          <div className="w-full bg-[#15665e] rounded-sm shadow my-8">
            <div className="flex items-center p-5 justify-between">
              <div>
                <PiUsersFourLight className="text-[#45CBA0] text-[30px]" />
                <h5 className="pt-2 font-serif text-[#fff] text-[20px]">
                  {userComparePercentenge?.currentMonth}
                </h5>
                <h5 className="py-2 font-serif text-[#45CBA0] text-[20px] font-[400]">
                  New Users
                </h5>
              </div>
              <div>
                <CircularProgressWithLabel
                  value={userComparePercentenge?.percentChange > 0 ? 100 : 0}
                  open={open}
                />
                <h5 className="text-center pt-4">
                  {userComparePercentenge?.percentChange !== Infinity &&
                  userComparePercentenge?.percentChange !== -Infinity
                    ? userComparePercentenge?.percentChange > 0
                      ? "+" + userComparePercentenge?.percentChange.toFixed(2)
                      : "-" + userComparePercentenge?.percentChange.toFixed(2)
                    : "N/A"}
                  %
                </h5>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[65%,35%] mt-[-40px]">
        <div className="bg-[#a8717a] w-[94%] mt-[40px] h-[50vh] shadow-sm m-auto">
          <OrdersAnalytics isDashboard={true} />
        </div>
        <div className="p-1">
          <h5 className="text-[#fff] text-[20px] font-[400] font-serif pb-1">
            Recent Transactions
          </h5>
          <div className="overflow-y-auto h-[60vh] w-full">
            <AllInvoices isDashboard={true} />
          </div>
        </div>
      </div>

      <div className="flex gap-5 p-5">
        <div className="flex-1 bg-purple-600 text-white p-5 rounded-lg shadow-lg">
          <h2>{analyticsData?.data?.bookCount || 0}</h2>
          <h3>Total Books</h3>
        </div>
        <div className="flex-1 bg-pink-700 text-white p-5 rounded-lg shadow-lg">
          <h2>{analyticsData?.data?.orderCount || 0}</h2>
          <h3>Total Book Orders</h3>
        </div>
        <div className="flex-1 bg-teal-600 text-white p-5 rounded-lg shadow-lg">
          <h2>{analyticsData?.data?.categoryCount || 0}</h2>
          <h3>Total Book Categories</h3>
        </div>
        <div className="flex-1 bg-sky-700 text-white p-5 rounded-lg shadow-lg">
          <h2>{analyticsData?.data?.userCount || 0}</h2>
          <h3>Total Book Users</h3>
        </div>
      </div>

      {/* مخطط تحليل الطلبات */}
      <div className="mt-8">
        <h5 className="text-center text-[20px] font-bold">Orders Analysis</h5>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={ordersChartData?.salesData || []}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              fill="#8884d8"
              paddingAngle={5}
              dataKey="sales"
              label={(entry) => `${entry.name}: ${entry.sales}`}
            >
              {ordersChartData?.salesData?.map((entry:any, index:any) => (
                <Cell
                  key={`cell-${index}`}
                  fill={`#${Math.floor(Math.random() * 16777215).toString(16)}`}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>


      <div className="mt-8">
  <h5 className="text-center text-[24px] font-bold text-gray-800 mb-6">Recent Posts</h5>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-5">
    {postsLoading ? (
      <div className="w-full text-center text-gray-600">Loading posts...</div>
    ) : (
      postsData?.posts?.map((post: any) => (
        <div
          key={post._id}
          className="bg-white shadow-lg rounded-lg overflow-hidden transition-transform transform hover:scale-105 duration-300 ease-in-out border border-gray-200"
        >
          <img 
            src={post.img || "/placeholder-image.png"} 
            alt={post.title}
            className="w-full h-48 object-cover object-center transition-transform duration-300 ease-in-out hover:scale-110"
          />
          <div className="p-5">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{post.title}</h3>
            <p className="text-sm text-gray-600 mb-4 line-clamp-3">{post.desc}</p>
            <div className="flex justify-between items-center">
              <button
                onClick={() => handleDelete(post._id)}
                className="px-5 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors duration-300"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))
    )}
  </div>

  {/* Confirmation Modal */}
  <Modal
    open={openModal}
    onClose={() => setOpenModal(false)}
    aria-labelledby="modal-title"
    aria-describedby="modal-description"
  >
    <Box
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
        borderRadius: 2,
      }}
    >
      <h2 id="modal-title" className="text-xl font-bold">Confirm Deletion</h2>
      <p id="modal-description" className="my-2">Are you sure you want to delete this post?</p>
      <div className="flex justify-end">
        <button
          onClick={() => setOpenModal(false)}
          className="px-4 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-400 transition-colors duration-300 mr-2"
        >
          Cancel
        </button>
        <button
          onClick={confirmDelete}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-300"
        >
          Confirm
        </button>
      </div>
    </Box>
  </Modal>
</div>


<div className="mt-8">
  <h5 className="text-center text-[24px] font-bold text-gray-800 mb-6">Monthly Post Analytics</h5>
  <ResponsiveContainer width="100%" height={400}>
    <LineChart data={postsAnalytics?.posts?.last12Months || []}>
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Legend />
      
      {/* خط العدد العام */}
      <Line 
        type="monotone" 
        dataKey="count" 
        stroke="#15665e" 
        strokeWidth={4} // سمك الخط
        strokeDasharray="5 5" // الخط المتقطع
        name="Total Books" // اسم الخط في الأسطورة
      />

      {/* خط الكتب المميزة */}
      <Line 
        type="monotone" 
        dataKey="featuredCount" 
        stroke="#d7359c" 
        strokeWidth={4} // سمك الخط
        strokeDasharray="5 5" // الخط المتقطع
        name="Featured Books" // اسم الخط في الأسطورة
      />
    </LineChart>
  </ResponsiveContainer>
</div>
<div className="mt-8">
      <h5 className="text-center text-[24px] font-bold text-gray-800 mb-6">
        Quiz Stats for Last 12 Months
      </h5>
      {quizStats && quizStats.length > 0 ? (
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={modifiedQuizStats}>
            <PolarGrid />
            <PolarAngleAxis dataKey="month" />
            
            {/* تحديد حد أقصى ثابت لنطاق المحور الرأسي */}
            <PolarRadiusAxis
              domain={[0, 100]} // النطاق بين 0 و 100%
              angle={30}
              tickFormatter={(tick) => `${tick}%`}
               // عرض النسب المئوية
            />
            
            {/* رسم الكويزات مع النسبة المئوية المحسوبة */}
            <Radar
              name="Total Quizzes"
              dataKey="totalQuizzes"
              stroke="#15665e"
              fill="#15665e"
              fillOpacity={0.3}
            />
            
            {/* رسم المحاولات */}
            <Radar
              name="Total Attempts"
              dataKey="totalAttempts"
              stroke="#d7359c"
              fill="#d7359c"
              fillOpacity={0.3}
            />
            
            {/* رسم المحاولات الصحيحة */}
            <Radar
              name="Correct Attempts"
              dataKey="totalCorrectAttempts"
              stroke="#45CBA0"
              fill="#45CBA0"
              fillOpacity={0.3}
            />
            
            {/* رسم المحاولات غير الصحيحة */}
            <Radar
              name="Incorrect Attempts"
              dataKey="totalIncorrectAttempts"
              stroke="#ff6600"
              fill="#ff6600"
              fillOpacity={0.3}
            />
            
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      ) : (
        <div>No data available for the last 12 months.</div>
      )}

      <div className="mt-6 text-center text-gray-700">
        <p><strong>Total Quizzes:</strong> Shows the total number of quizzes conducted each month (green line).</p>
        <p><strong>Total Attempts:</strong> Displays the total number of attempts made by users per month (pink line).</p>
        <p><strong>Correct Attempts:</strong> Represents the total number of correct attempts per month (teal line).</p>
        <p><strong>Incorrect Attempts:</strong> Represents the total number of incorrect attempts per month (orange line).</p>
      </div>
      <br />
      <br />
    </div>








    </div>
  );
};

export default DashboardWidget;
