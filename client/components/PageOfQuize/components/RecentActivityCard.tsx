/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Box,
} from "@mui/material";
import Link from "next/link";
import HistoryIcon from "@mui/icons-material/History"; // أيقونة من Material Icons
import HistoryComponent from "./HistoryComponent";
import { useGetGamesCountByUserQuery } from "@/redux/features/quize/quizApi";


type Props = {};

const RecentActivityCard = (props: Props) => {
  // استدعاء دالة API لجلب عدد الألعاب
  const { data: gamesCount, isLoading, isError } = useGetGamesCountByUserQuery({});

  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }

  if (isError || !gamesCount) {
    return <Typography>Error loading data.</Typography>;
  }

  return (
    <Card
      sx={{
        gridColumn: {
          xs: "span 4",
          lg: "span 3",
        },
        boxShadow: 3,
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <CardHeader
        title={
          <Box display="flex" alignItems="center" gap={1}>
            <HistoryIcon fontSize="large" color="primary" />
            <Typography variant="h5" fontWeight="bold">
              <Link href="/history" style={{ textDecoration: "none", color: "inherit" }}>
                Recent Activity
              </Link>
            </Typography>
          </Box>
        }
        subheader={
          <Typography variant="body2" color="text.secondary">
            You have played a total of {gamesCount.count} quizzes.
          </Typography>
        }
        sx={{
          pb: 1,
          borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
        }}
      />
      <CardContent
        sx={{
          maxHeight: "580px",
          overflow: "auto",
          paddingLeft: 2,
        }}
      >
        <HistoryComponent limit={5} userId={"user-id-placeholder"} />
      </CardContent>
    </Card>
  );
};

export default RecentActivityCard;
