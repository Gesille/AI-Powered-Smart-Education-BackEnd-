/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, Typography, Box, TextField } from "@mui/material";
import WordCloud from "./WordCloud";
import WhatshotIcon from "@mui/icons-material/Whatshot"; // أيقونة المواضيع الساخنة
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline"; // أيقونة الخطأ
import { useGenerateTopicsQuery } from "@/redux/features/quize/quizApi";

type Props = {};

const HotTopicsCard = (props: Props) => {
  const [prompt, setPrompt] = useState<string>("programming"); // القيمة الأولية للـ prompt

  // استدعاء الـ API لجلب المواضيع بناءً على الـ prompt
  const { data, isLoading, error } = useGenerateTopicsQuery(prompt);

  // التأكد من أن الاستجابة تحتوي على خاصية topics
  const topics = data?.topics || [];

  // تنسيق البيانات لتتناسب مع مكون WordCloud
  const formattedTopics =
    topics.map((topic: any) => ({
      text: topic.text,
      value: topic.value,
    })) || [];

  // تحديد إذا كانت هناك بيانات أم لا
  const hasTopics = formattedTopics.length > 0;

  useEffect(() => {
    // هذا التأثير سيتسبب في إعادة الاستعلام عند تغيير الـ prompt
  }, [prompt]);

  return (
    <Card
      sx={{
        gridColumn: "span 4",
        boxShadow: 3,
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <CardHeader
        title={
          <Box display="flex" alignItems="center" gap={1}>
            <WhatshotIcon
              fontSize="large"
              color="primary"
              sx={{ position: "relative", top: -5 }} // رفع الأيقونة للأعلى
            />
            <Typography
              variant="h5"
              component="div"
              fontWeight="bold"
              sx={{ mb: 1 }}
            >
              Hot Topics
            </Typography>
          </Box>
        }
        subheader={
          <Typography variant="body2" color="text.secondary" sx={{ mt: -1 }}>
            Click on a topic to start a quiz on it.
          </Typography>
        }
        sx={{
          pb: 1,
          borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
        }}
      />
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
          <TextField
            label="Search Topics"
            variant="outlined"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)} // تغيير الـ prompt عند الكتابة
            size="small"
            sx={{ width: "200px" }}
          />
        </Box>

        {isLoading ? (
          <Typography variant="body2" color="text.secondary" sx={{ pl: 2 }}>
            Loading topics, please wait...
          </Typography>
        ) : error ? (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              pl: 2,
            }}
          >
            <ErrorOutlineIcon color="error" />
            <Typography variant="body2" color="error">
              Error loading topics. Please try again later.
            </Typography>
          </Box>
        ) : hasTopics ? (
          <Box sx={{ pl: 2 }}>
            <WordCloud formattedTopics={formattedTopics} />
          </Box>
        ) : (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 1,
              textAlign: "center",
              minHeight: "150px",
            }}
          >
            <WhatshotIcon
              color="disabled"
              fontSize="large"
              sx={{ position: "relative", top: -5 }} // رفع الأيقونة للأعلى
            />
            <Typography variant="body2" color="text.secondary">
              No topics available at the moment. Check back later!
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default HotTopicsCard;
