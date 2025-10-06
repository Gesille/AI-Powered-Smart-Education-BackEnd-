/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, Typography, Box } from "@mui/material";
import { History as HistoryIcon } from "@mui/icons-material"; // استبدال بأيقونة Material-UI

type Props = {};

const HistoryCard = (props: Props) => {
  const router = useRouter();

  return (
    <Card
      onClick={() => {
        router.push("/history");
      }}
      sx={{
        cursor: "pointer",
        overflow: "hidden",
        position: "relative",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)",
        },
      }}
    >
      {/* شريط خلفي ملون أعلى البطاقة */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "6px",
          background: "linear-gradient(90deg, #4f46e5, #06b6d4)",
        }}
      />
      <CardHeader
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pb: 1,
        }}
        title={
          <Typography
            variant="h5"
            component="div"
            fontWeight="bold"
            sx={{
              color: "#1e293b",
              "&:hover": { color: "#4f46e5", transition: "color 0.3s ease" },
            }}
          >
            History
          </Typography>
        }
        action={
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 50,
              height: 50,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
            }}
          >
            <HistoryIcon sx={{ color: "white", fontSize: "2rem" }} />
          </Box>
        }
      />
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          View past quiz attempts and track your progress over time. Challenge
          yourself to keep improving!
        </Typography>
      </CardContent>
    </Card>
  );
};

export default HistoryCard;
