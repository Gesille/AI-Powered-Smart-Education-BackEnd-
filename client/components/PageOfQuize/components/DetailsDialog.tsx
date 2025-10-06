/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";
import { HelpOutline as HelpCircle } from "@mui/icons-material";
import Image from "next/image";

type Props = {};

const DetailsDialog = (props: Props) => {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <Button
        variant="contained"
        onClick={handleOpen}
        startIcon={<HelpCircle />}
        sx={{
          background: "linear-gradient(to right, #4f46e5, #6366f1)",
          color: "white",
          padding: "10px 20px",
          textTransform: "none",
          fontWeight: "bold",
          borderRadius: "8px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          "&:hover": {
            background: "linear-gradient(to right, #6366f1, #4f46e5)",
            transform: "translateY(-2px)",
            boxShadow: "0 8px 12px rgba(0, 0, 0, 0.2)",
          },
          "&:active": {
            transform: "translateY(0)",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          },
        }}
      >
        What is this
      </Button>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "16px",
            boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)",
          },
        }}
      >
        <DialogTitle
          sx={{
            fontSize: "1.75rem",
            fontWeight: "bold",
            textAlign: "center",
            color: "#4f46e5",
            marginBottom: "16px",
          }}
        >
          Welcome to Quizzzy!
        </DialogTitle>
        <DialogContent>
          <Typography
            variant="body1"
            paragraph
            sx={{
              fontSize: "1rem",
              color: "#4b5563",
              lineHeight: "1.6",
              textAlign: "justify",
            }}
          >
            Are you tired of mundane and repetitive quizzes? Say goodbye to the
            ordinary and embrace the extraordinary with Quizmefy! Our platform
            is revolutionizing the quiz and trivia experience by harnessing the
            immense potential of artificial intelligence.
          </Typography>
          <Box mt={4}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                fontSize: "1.25rem",
                color: "#1e293b",
                marginBottom: "16px",
              }}
            >
              Built with:
            </Typography>
            <Box
              display="grid"
              gridTemplateColumns={{
                xs: "repeat(2, 1fr)",
                sm: "repeat(3, 1fr)",
                md: "repeat(4, 1fr)",
              }}
              gap={3}
            >
              {[
                { name: "Planet Scale", src: "/quizmify/planetscale.png" },
                { name: "Next.js", src: "/quizmify/nextjs.png" },
                { name: "Tailwind", src: "/quizmify/tailwind.png" },
                { name: "NextAuth", src: "/quizmify/nextauth.png" },
                { name: "OpenAI", src: "/quizmify/openai.png" },
                { name: "React Query", src: "/quizmify/react-query.png" },
                { name: "MongoDB", src: "/quizmify/mongodb.png" },
                { name: "TypeScript", src: "/quizmify/typescript.png" },
              ].map((tech, idx) => (
                <Box
                  key={idx}
                  display="flex"
                  alignItems="center"
                  gap={1.5}
                  sx={{
                    padding: "12px",
                    borderRadius: "8px",
                    background: "#f9fafb",
                    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": {
                      transform: "scale(1.05)",
                      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.15)",
                    },
                  }}
                >
                  <Image
                    alt={tech.name}
                    src={tech.src}
                    width={40}
                    height={40}
                  />
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: "600", color: "#374151" }}
                  >
                    {tech.name}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleClose}
            sx={{
              textTransform: "none",
              fontWeight: "bold",
              color: "#1e293b",
              "&:hover": {
                backgroundColor: "#e5e7eb",
              },
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default DetailsDialog;
