"use client";

import React from "react";
import { Modal, Box, Card, CardContent, CardHeader, Button, Typography, Stack } from "@mui/material";
import { useRouter } from "next/navigation"; // لاستخدام التنقل بين الصفحات

// تعريف نوع props
interface HomeModalProps {
  open: boolean; // تحديد النوع على أنه boolean
  onClose: () => void; // دالة بدون إرجاع (void)
}

const HomeModal: React.FC<HomeModalProps> = ({ open, onClose }) => {
  const router = useRouter(); // لإنشاء كائن التنقل

  // دالة التنقل إلى صفحة أخرى
  const handleContinue = () => {
    router.push("/aiquize"); // قم بتغيير "/next-page" إلى مسار الصفحة المطلوبة
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
        bgcolor="rgba(0, 0, 0, 0.7)"
        p={2}
      >
        <Card sx={{ width: 400, borderRadius: 3, boxShadow: 6 }}>
          <CardHeader
            title="Welcome to Quizzzy 🔥!"
            subheader="Quizzzy is a platform for creating quizzes using AI! Continue with the next step below."
            titleTypographyProps={{
              variant: "h5",
              fontWeight: "bold",
              textAlign: "center",
              color: "#5e35b1",
            }}
            subheaderTypographyProps={{
              variant: "body2",
              color: "text.secondary",
              textAlign: "center",
              marginBottom: 2,
            }}
          />
          <CardContent sx={{ textAlign: "center", paddingBottom: 4 }}>
            <Typography variant="body1" color="text.secondary" paragraph>
              Discover a more efficient way to evaluate yourself and keep improving your skills.
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center" mt={2}>
              {/* زر الإغلاق */}
              <Button
                variant="outlined"
                color="error"
                sx={{
                  fontWeight: "bold",
                  py: 1,
                  px: 3,
                  textTransform: "none",
                  borderRadius: 2,
                }}
                onClick={onClose} // إغلاق المودال عند النقر
              >
                Close
              </Button>

              {/* زر المتابعة */}
              <Button
                variant="contained"
                color="secondary"
                sx={{
                  fontWeight: "bold",
                  py: 1,
                  px: 3,
                  textTransform: "none",
                  fontSize: "1.1rem",
                  borderRadius: 2,
                  background: "linear-gradient(45deg, #6a1b9a, #ff4081)",
                  "&:hover": {
                    background: "linear-gradient(45deg, #ff4081, #6a1b9a)",
                  },
                }}
                onClick={handleContinue} // التنقل إلى صفحة أخرى
              >
                Continue
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Modal>
  );
};

export default HomeModal;
