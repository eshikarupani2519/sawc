import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Divider,Link
} from "@mui/material";
import { useState,React } from "react";
import axios from "axios";

export default function NgoLogin() {
  const url=import.meta.env.VITE_API_URL;
   const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const response = await axios.post(`${url}/ngos/login`, {
        email: email.toLowerCase(),
        password
      });

      if (response.data.success) {
        alert(response.data.message);
        // console.log("Logged in NGO:", response.data.user);
      // console.log("fe tak sahi");
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Try again later.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f6f8",
      }}
    >
      <Card
        sx={{
          width: {xs:370,md:420},
          borderRadius: 4,
          boxShadow: "0 10px  10px rgba(0,0,0,0.08)",
          p: 2,
        }}
      >
        <CardContent>
          {/* Title */}
          <Typography
            variant="h6"
            align="center"
            sx={{ fontWeight: 600, mb: 3 }}
          >
            NGO Login
          </Typography>

          {/* Email */}
          <Typography sx={{ mb: 1, fontWeight: 500 }}>
            Email (Username)
          </Typography>
          <TextField
          value={email}
           onChange={(e) => setEmail(e.target.value)}
            fullWidth
            size="small"
            variant="outlined"
            sx={{
              mb: 3,
              maxHeight:"20px",
              padding:0,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
             
            }}
          />

          {/* Password */}
          <Typography sx={{ mb: 1, fontWeight: 500 }}>
            Password
          </Typography>
          <TextField
           value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            size="small"
            type="password"
            variant="outlined"
            sx={{
              mb: 3,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
            }}
          />

          {/* Login Button */}
          <Button
          onClick={handleLogin}
            fullWidth
            sx={{
              backgroundColor: "#8c79c9",
              color: "#fff",
              borderRadius: 4,
              py: 1.2,
              fontSize: 16,
              textTransform: "none",
              mb: 3,
              "&:hover": {
                backgroundColor: "#7a66bb",
              },
            }}
          >
            Login
          </Button>

          <Divider sx={{ mb: 3 }} />

          {/* Footer Links */}
          <Typography align="center" sx={{ mb: 1 }}>
            Don’t have an account?{" "}
            <Link
              component="a"
              sx={{ color: "gray", cursor: "pointer", fontWeight: 500 }}
              href="/ngo_register"
            >
              Register your NGO
            </Link>
          </Typography>

          <Link
            align="center"
            sx={{
              color: "gray",
              cursor: "pointer",
              fontWeight: 500,
            }}
            href="/forgot-password/ngo"
          >
            Forgot your password?
          </Link>
        </CardContent>
      </Card>
    </Box>
  );
}
