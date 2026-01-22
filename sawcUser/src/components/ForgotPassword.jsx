import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const { accType } = useParams();
  const navigate = useNavigate();

  // normalize + safeguard
  const type = accType === "ngo" ? "ngo" : "individual";
  const isNGO = type === "ngo";

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

//   const handleSubmit = async () => {
//     if (!email) return;

//     setLoading(true);

//     try {
//       await fetch("/api/auth/forgot-password", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           email,
//           accType: type, // always correct now
//         }),
//       });

//       alert("If the account exists, a reset link has been sent.");
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fafafa",
        px: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 520,
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
          {isNGO
            ? "NGO Account – Forgot Password"
            : "Individual Account – Forgot Password"}
        </Typography>

        <Typography sx={{ color: "text.secondary", mb: 3 }}>
          Enter the email address for your{" "}
          {isNGO ? "NGO" : "individual"} account. If it exists,
          we’ll email you a reset link.
        </Typography>

        <Typography sx={{ mb: 1, fontWeight: 500 }}>
          {isNGO ? "NGO Email" : "Email"}
        </Typography>

        <TextField
          fullWidth
          placeholder={
            isNGO ? "ngo@example.org" : "user@example.com"
          }
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{ mb: 3 }}
        />

        <Button
          fullWidth
          disabled={loading}
        //   onClick={handleSubmit}
          sx={{
            height: 48,
            borderRadius: 999,
            backgroundColor: "#8a74d6",
            color: "#fff",
            textTransform: "none",
            fontWeight: 600,
            "&:hover": {
              backgroundColor: "#7a64c6",
            },
          }}
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </Button>
      </Paper>
    </Box>
  );
}
