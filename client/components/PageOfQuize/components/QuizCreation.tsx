/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Button,
  Box,
  CircularProgress,
  Typography,
  IconButton,
  Divider,
} from "@mui/material";
import { Quiz, CheckCircle, Close as CloseIcon } from "@mui/icons-material";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

import { quizCreationSchema } from "@/components/PageOfQuize/schemas/forms/quiz";
import { useCreateGameMutation } from "@/redux/features/quize/quizApi";

type Props = {
  topic: string;
  open: boolean;
  onClose: () => void;
};

type Input = z.infer<typeof quizCreationSchema>;

const QuizCreationModal = ({ topic: topicParam, open, onClose }: Props) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [finished, setFinished] = useState(false);

  const [createGame] = useCreateGameMutation();

  const form = useForm<Input>({
    resolver: zodResolver(quizCreationSchema),
    defaultValues: {
      topic: topicParam,
      gameType: "mcq",
      amount: 3,
    },
  });

  const onSubmit = async (data: Input) => {
    setLoading(true);
    console.log("Data being sent:", data); 
    try {
      const { gameId } = await createGame({ amount: data.amount, topic: data.topic, gameType: data.gameType }).unwrap();

      setFinished(true);
      toast.success("Quiz created successfully!");
      setTimeout(() => {
        if (data.gameType === "mcq") {
          router.push(`/play/mcq/${gameId}`);
        } else {
          router.push(`/play/open-ended/${gameId}`);
        }
        onClose();
      }, 2000);
    } catch (error) {
      setLoading(false);
      toast.error("Something went wrong. Please try again later.");
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "16px",
          boxShadow: "0px 10px 40px rgba(0, 0, 0, 0.1)",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #e0e0e0",
          padding: "16px 24px",
        }}
      >
        <Typography variant="h5" fontWeight="bold" textAlign="center" sx={{ flex: 1, color: "#3f51b5" }}>
          Create Your Quiz
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ padding: "24px" }}>
        <Typography variant="body1" color="textSecondary" sx={{ mb: 3, textAlign: "center" }}>
          Let’s create an engaging quiz to test your knowledge!
        </Typography>
        <form onSubmit={form.handleSubmit(onSubmit)}>
        <TextField
  fullWidth
  label="Topic"
  variant="outlined"
  margin="normal"
  {...form.register("topic")}
  helperText={form.formState.errors.topic?.message || "Enter a topic for your quiz"}
  error={!!form.formState.errors.topic}
/>
<TextField
  fullWidth
  label="Number of Questions"
  variant="outlined"
  margin="normal"
  type="number"
  inputProps={{ min: 1, max: 10 }}
  {...form.register("amount", {
    valueAsNumber: true,
  })}
  helperText={form.formState.errors.amount?.message || "Choose between 1 and 10 questions"}
  error={!!form.formState.errors.amount}
/>
<Box display="flex" justifyContent="space-between" mt={2}>
  <Button
    variant={form.watch("gameType") === "mcq" ? "contained" : "outlined"}
    startIcon={<CheckCircle />}
    onClick={() => {
      form.setValue("gameType", "mcq");
      console.log("Type changed to: mcq");
    }}
    fullWidth
    sx={{ mr: 1 }}
    type="button"
  >
    Multiple Choice
  </Button>
  <Button
    variant={form.watch("gameType") === "open_ended" ? "contained" : "outlined"}
    startIcon={<Quiz />}
    onClick={() => {
      form.setValue("gameType", "open_ended");
      console.log("Type changed to: open_ended");
    }}
    fullWidth
    sx={{ ml: 1 }}
    type="button"
  >
    Open Ended
  </Button>
</Box>



<Typography color="error" variant="body2" mt={1}>
  {form.formState.errors.gameType?.message}
</Typography>

        </form>
      </DialogContent>
      <Divider sx={{ my: 2 }} />
      <DialogActions
        sx={{
          px: 3,
          pb: 3,
          flexDirection: "column",
          gap: 1,
        }}
      >
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          onClick={form.handleSubmit(onSubmit)}
          disabled={loading}
          sx={{
            py: 1.5,
            textTransform: "capitalize",
            borderRadius: "8px",
            background: "linear-gradient(to right, #4f46e5, #06b6d4)",
          }}
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
        >
          {loading ? "Loading..." : "Submit"}
        </Button>
        <Button
          onClick={onClose}
          color="secondary"
          fullWidth
          sx={{
            py: 1.5,
            textTransform: "capitalize",
            borderRadius: "8px",
            color: "#757575",
          }}
        >
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default QuizCreationModal;
