import React from "react";
import { Card, CardContent, CardHeader } from "@mui/material"; // استخدام مكوّنات MUI
import { Typography } from "@mui/material"; // استخدام Typography بدلاً من CardTitle
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty"; // استبدال Hourglass من lucide-react

import { differenceInSeconds } from "date-fns";
import { formatTimeDelta } from "./lib/utils";

type Props = {
  timeEnded: Date;
  timeStarted: Date;
};

const TimeTakenCard = ({ timeEnded, timeStarted }: Props) => {
  return (
    <Card className="md:col-span-4">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <Typography variant="h5" className="text-2xl font-bold">
          Time Taken
        </Typography>
        <HourglassEmptyIcon />
      </CardHeader>
      <CardContent>
        <div className="text-sm font-medium">
          {formatTimeDelta(differenceInSeconds(timeEnded, timeStarted))}
        </div>
      </CardContent>
    </Card>
  );
};

export default TimeTakenCard;
