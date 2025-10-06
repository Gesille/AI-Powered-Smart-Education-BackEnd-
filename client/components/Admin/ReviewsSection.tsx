/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FC } from "react";

import { Typography, Box } from "@mui/material";
import { useGetCourseDetailsQuery } from "@/redux/features/courses/coursesApi";

interface ReviewsSectionProps {
  courseId: string;
}

const ReviewsSection: FC<ReviewsSectionProps> = ({ courseId }) => {
  const { data, isLoading } = useGetCourseDetailsQuery(courseId);

  if (isLoading) return <p>Loading reviews...</p>;

  return (
    <Box>
      <Typography variant="h6" className="text-[#1e293b] font-semibold">
        Reviews
      </Typography>
      {data?.reviews?.length > 0 ? (
        <Box>
          {data.reviews.map((review: any) => (
            <Box
              key={review._id}
              className="p-4 bg-[#f9fafb] rounded-md shadow-md mt-2"
            >
              <Typography variant="body1" className="text-[#111827] font-bold">
                {review.user?.name || "Anonymous"}
              </Typography>
              <Typography variant="body2" className="text-[#6b7280]">
                {review.comment}
              </Typography>
              <Typography
                variant="body2"
                className="text-[#d7359c] font-medium"
              >
                Rating: {review.rating}/5
              </Typography>
            </Box>
          ))}
        </Box>
      ) : (
        <Typography variant="body2" className="text-[#6b7280]">
          No reviews yet.
        </Typography>
      )}
    </Box>
  );
};

export default ReviewsSection;
