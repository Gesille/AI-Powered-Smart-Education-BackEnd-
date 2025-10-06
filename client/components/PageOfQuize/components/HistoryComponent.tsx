/* eslint-disable @typescript-eslint/no-unused-vars */

import { useGetGamesByUserQuery } from "@/redux/features/quize/quizApi";
import {
  faClock,
  faCheckCircle,
  faPenToSquare,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import React from "react";


interface Game {
  _id: string; // تغيير من id إلى _id ليتوافق مع الاستجابة
  gameType: "mcq" | "open-ended";
  topic: string;
  timeStarted: string;
  timeEnded?: string | null;
}

type Props = {
  limit: number;
  userId: string;
};

const HistoryComponent = ({ limit, userId }: Props) => {
  const { data: response = {}, isLoading, isError } = useGetGamesByUserQuery({});
  console.log(response);

  const games = response.games || [];
  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Error loading games</p>;
  }
 

  return (
    <div className="space-y-8">
      {games.slice(0, limit).map((game: Game) => (
        <div className="flex items-center justify-between" key={game._id}>
          <div className="flex items-center">
            {game.gameType === "mcq" ? (
              <FontAwesomeIcon icon={faCheckCircle} className="mr-3 text-green-500" />
            ) : (
              <FontAwesomeIcon icon={faPenToSquare} className="mr-3 text-blue-500" />
            )}
            <div className="ml-4 space-y-1">
              <Link
                className="text-base font-medium leading-none underline"
                href={`/statistics/${game._id}`}
              >
                {game.topic}
              </Link>
              <p className="flex items-center px-2 py-1 text-xs text-white rounded-lg w-fit bg-slate-800">
                <FontAwesomeIcon icon={faClock} className="w-4 h-4 mr-1" />
                {new Date(game.timeEnded ?? 0).toLocaleDateString()}
              </p>
              <p className="text-sm text-muted-foreground">
                {game.gameType === "mcq" ? "Multiple Choice" : "Open-Ended"}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HistoryComponent;
