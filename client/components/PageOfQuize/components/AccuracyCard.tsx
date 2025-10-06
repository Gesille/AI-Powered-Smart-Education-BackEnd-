import React from "react";
import { Card, CardContent, CardHeader } from "@mui/material"; // استخدام MUI
import { Typography } from "@mui/material"; // استخدام Typography بدلاً من CardTitle
import GpsFixedIcon from "@mui/icons-material/GpsFixed"; // استبدال Target بأيقونة من MUI

type Props = { accuracy: number };

const AccuracyCard = ({ accuracy }: Props) => {
  accuracy = Math.round(accuracy * 100) / 100;
  return (
    <Card className="md:col-span-3">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <Typography variant="h5" className="text-2xl font-bold">
          Average Accuracy
        </Typography>
        <GpsFixedIcon />
      </CardHeader>
      <CardContent>
        <div className="text-sm font-medium">{accuracy.toString() + "%"}</div>
      </CardContent>
    </Card>
  );
};

export default AccuracyCard;
