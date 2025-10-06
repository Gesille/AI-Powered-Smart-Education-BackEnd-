import React from "react";
import { Card, CardContent, CardHeader, Typography } from "@mui/material"; // استخدام MUI
import EmojiEvents from "@mui/icons-material/EmojiEvents"; // أيقونة مشابهة للكأس

type Props = { accuracy: number };

const ResultsCard = ({ accuracy }: Props) => {
  return (
    <Card className="md:col-span-7">
      <CardHeader
        className="flex flex-row items-center justify-between space-y-0 pb-7"
        title={
          <Typography variant="h5" className="text-2xl font-bold">
            Results
          </Typography>
        }
        action={<EmojiEvents />}
      />
      <CardContent className="flex flex-col items-center justify-center h-3/5">
        {accuracy > 75 ? (
          <>
            <EmojiEvents className="mr-4" style={{ color: "gold" }} fontSize="large" />
            <div className="flex flex-col text-2xl font-semibold text-yellow-400">
              <span>Impressive!</span>
              <span className="text-sm text-center text-black opacity-50">
                {"> 75% accuracy"}
              </span>
            </div>
          </>
        ) : accuracy > 25 ? (
          <>
            <EmojiEvents className="mr-4" style={{ color: "silver" }} fontSize="large" />
            <div className="flex flex-col text-2xl font-semibold text-stone-400">
              <span>Good job!</span>
              <span className="text-sm text-center text-black opacity-50">
                {"> 25% accuracy"}
              </span>
            </div>
          </>
        ) : (
          <>
            <EmojiEvents className="mr-4" style={{ color: "brown" }} fontSize="large" />
            <div className="flex flex-col text-2xl font-semibold text-yellow-800">
              <span>Nice try!</span>
              <span className="text-sm text-center text-black opacity-50">
                {"< 25% accuracy"}
              </span>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default ResultsCard;
