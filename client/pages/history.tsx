/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Box, Button, Typography, Stack } from "@mui/material";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import HistoryComponent from "@/components/PageOfQuize/components/HistoryComponent";
import { useGetGamesByUserQuery } from "@/redux/features/quize/quizApi";

type Props = {};

const History = (props: Props) => {
  const [gamesData, setGamesData] = useState<any[]>([]);
  const { data: games, isLoading, isError } = useGetGamesByUserQuery({});

  useEffect(() => {
    if (games) {
      setGamesData(games);
    }
  }, [games]);

  if (isLoading) {
    return <Typography variant="h6" color="primary">Loading...</Typography>;
  }

  if (isError) {
    return <Typography variant="h6" color="error">Error loading games.</Typography>;
  }

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      bgcolor="#1e293b" // خلفية رمادية مائلة إلى الأزرق
      sx={{ padding: 5 }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "900px",
          backgroundColor: "#0f172a", // خلفية داخلية داكنة جدًا
          padding: 3,
          borderRadius: "24px",
          boxShadow: "0 15px 45px rgba(0, 0, 0, 0.5)", 
          textAlign: "center",
          color: "#e2e8f0", // لون النص فاتح
        }}
      >
        {/* Header Section */}
        <Stack spacing={3} mb={3}>
          <Typography variant="h4" color="#38bdf8" fontWeight="bold">
            Your Gaming History
          </Typography>
          <Typography variant="body1" color="#94a3b8" sx={{ fontSize: "1rem" }}>
            Explore your game stats and history.
          </Typography>
        </Stack>

        {/* Divider */}
        <Box sx={{ borderBottom: "1px solid #334155", marginBottom: 3 }} />

        {/* Action Button */}
        <Box mb={4}>
          <Link href="/aiquize" passHref>
            <Button
              startIcon={<ArrowBackIosIcon />}
              variant="contained"
              size="large"
              sx={{
                padding: "14px 30px",
                borderRadius: "50px",
                backgroundColor: "#38bdf8", // لون مميز للأزرار
                color: "#0f172a", // لون النص داخل الزر
                "&:hover": {
                  backgroundColor: "#0284c7", // لون أغمق عند التمرير
                },
              }}
            >
              Back to Dashboard
            </Button>
          </Link>
        </Box>

        {/* History Content Section */}
        <Box sx={{ maxHeight: "60vh", overflowY: "auto" }}>
          <HistoryComponent limit={100} userId={"mockUserId"} />
        </Box>
      </Box>
    </Box>
  );
};

export default History;
