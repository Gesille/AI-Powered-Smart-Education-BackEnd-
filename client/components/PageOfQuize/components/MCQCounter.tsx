import React from "react";
import { Card, Typography, Divider } from "@mui/material"; // استخدام Card وTypography وDivider من MUI
import { CheckCircle, Cancel } from "@mui/icons-material"; // استخدام أيقونات من MUI

type Props = {
  correct_answers: number;
  wrong_answers: number;
};

const MCQCounter = ({ correct_answers, wrong_answers }: Props) => {
  return (
    <Card className="flex flex-row items-center justify-center p-2">
      <CheckCircle color="success" fontSize="large" />
      <Typography variant="h5" className="mx-3 text-green-600">
        {correct_answers}
      </Typography>

      <Divider orientation="vertical" flexItem />

      <Typography variant="h5" className="mx-3 text-red-600">
        {wrong_answers}
      </Typography>
      <Cancel color="error" fontSize="large" />
    </Card>
  );
};

export default MCQCounter;