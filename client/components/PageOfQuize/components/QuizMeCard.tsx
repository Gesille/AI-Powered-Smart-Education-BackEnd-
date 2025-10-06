import React from "react";
import { Card, CardContent, CardHeader, Typography, Box } from "@mui/material";
import { School as QuizIcon } from "@mui/icons-material"; // أيقونة جديدة معبرة

type Props = {
  onClick: () => void; // تعريف الخاصية onClick هنا
};

const QuizMeCard = ({ onClick }: Props) => {
  return (
    <Card
      onClick={onClick} // الآن يمكن تمرير الدالة على النقر هنا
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
      {/* إضافة خلفية ملونة للأيقونة */}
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
            Quiz me!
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
            <QuizIcon sx={{ color: "white", fontSize: "2rem" }} />
          </Box>
        }
      />
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          Challenge yourself to a quiz with a topic of your choice. Push your limits and expand your knowledge!
        </Typography>
      </CardContent>
    </Card>
  );
};

export default QuizMeCard;
