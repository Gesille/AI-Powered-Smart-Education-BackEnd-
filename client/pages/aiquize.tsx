/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from "react";
import QuizCreationModal from "@/components/PageOfQuize/components/QuizCreation";
import DetailsDialog from "@/components/PageOfQuize/components/DetailsDialog";
import HistoryCard from "@/components/PageOfQuize/components/HistoryCard";
import HotTopicsCard from "@/components/PageOfQuize/components/HotTopicsCard";
import QuizMeCard from "@/components/PageOfQuize/components/QuizMeCard";
import RecentActivityCard from "@/components/PageOfQuize/components/RecentActivityCard";
import { useGetGamesCountByUserQuery } from "@/redux/features/quize/quizApi";
import {
   
   
    Typography,
    
  } from "@mui/material"; 
type Props = {};

export const metadata = {
  title: "Dashboard | Quizzzy",
  description: "Quiz yourself on anything!",
};

const Dashboard = (props: Props) => {
      const { data: gamesCount, isLoading, isError } = useGetGamesCountByUserQuery({});
  const [openModal, setOpenModal] = useState(false); // حالة فتح الـ Modal

  const handleModalOpen = () => setOpenModal(true); // دالة لفتح الـ Modal
  const handleModalClose = () => setOpenModal(false); // دالة لإغلاق الـ Modal
  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }

  if (isError || !gamesCount) {
    return <Typography>Error loading data.</Typography>;
  }

  return (
    <main className="p-8 mx-auto w-full bg-gradient-to-r from-gray-50 via-blue-100 to-sky-300 rounded-xl shadow-2xl">
      {/* Header Section */}
      <header className="flex flex-col sm:flex-row items-center justify-between pb-6 border-b border-gray-300">
        <div>
          <h2 className="text-5xl font-extrabold text-blue-900 tracking-tight leading-tight transition-all duration-300 hover:text-blue-700">
            Hello Giselle
          </h2>
          <p className="mt-2 text-lg text-gray-700">
            Manage your quizzes and track your progress effortlessly.
          </p>
        </div>
        <DetailsDialog />
      </header>

      {/* Stats Section */}
      <section className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4">
        {[{ title: "Total Quizzes", value: gamesCount.gamesCount, color: "from-blue-400 to-blue-500" },
          { title: "Completed", value: 98, color: "from-green-400 to-green-500" },
          { title: "Pending", value: 22, color: "from-yellow-400 to-yellow-500" },
          { title: "Average Score", value: "85%", color: "from-purple-400 to-purple-500" },
        ].map((stat, idx) => (
          <div
            key={idx}
            className={`p-6 rounded-lg shadow-lg bg-gradient-to-r ${stat.color} text-white flex flex-col items-center justify-center hover:scale-105 transform transition duration-300`}
          >
            <h3 className="text-xl font-medium">{stat.title}</h3>
            <p className="text-4xl font-bold mt-2">{stat.value}</p>
          </div>
        ))}
      </section>

      {/* Cards Section - Row Layout */}
      <div className="flex flex-wrap gap-8 mt-8 justify-between">
        <div className="flex-1 min-w-[300px]">
          <QuizMeCard onClick={handleModalOpen} />
        </div>
        <div className="flex-1 min-w-[300px]">
          <HistoryCard />
        </div>
      </div>

      {/* HotTopicsCard and RecentActivityCard in Row Layout */}
      <div className="flex flex-wrap gap-8 mt-8 justify-between">
        <div className="flex-1 min-w-[300px]">
          <HotTopicsCard />
        </div>
        <div className="flex-1 min-w-[300px]">
          <RecentActivityCard />
        </div>
      </div>

      {/* عرض الـ Modal عند فتحه */}
      {openModal && (
        <QuizCreationModal
          topic="General" // تعيين الموضوع الافتراضي أو يمكن تعديله حسب الحاجة
          open={openModal}
          onClose={handleModalClose}
        />
      )}
    </main>
  );
};

export default Dashboard;
