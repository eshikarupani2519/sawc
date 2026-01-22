import {
    Box,
    Button,
    Card,
    CardContent,
    Checkbox,
    Divider,
    FormControlLabel,
    TextField,
    Typography, Link
} from "@mui/material";
import { useState } from "react";
import axios from "axios";


export default function IndividualLogin() {
    const url = import.meta.env.VITE_API_URL;
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        if (!email || !password) {
            alert("Please enter email and password");
            return;
        }

        try {
              const response = await axios.post(`${url}/volunteers/login`, {
                email: email.toLowerCase(),
                password
              });

              if (response.data.success) {
                alert(response.data.message);
            console.log("Logged in NGO:", response.data.user);
            // console.log("fe tak sahi");
              } else {
                alert(response.data.message);
              }
            // console.log("fe tak sahi");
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
                    width: { xs: 370, md: 420 },
                    borderRadius: 4,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                    p: 2,
                }}
            >
                <CardContent>
                    {/* Title */}
                    <Typography
                        variant="h5"
                        sx={{ fontWeight: 600, mb: 4 }}
                    >
                        Volunteer Login
                    </Typography>

                    {/* Email */}
                    <Typography sx={{ mb: 1, fontWeight: 500 }}>
                        Email
                    </Typography>
                    <TextField
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        fullWidth
                        size="small"
                        variant="outlined"
                        sx={{
                            mb: 3,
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
                            mb: 2,
                            "& .MuiOutlinedInput-root": {
                                borderRadius: 2,

                            },


                        }}
                    />

                    {/* Remember + Forgot */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            mb: 3,
                        }}
                    >
                        <FormControlLabel
                            control={<Checkbox disabled />}
                            label={
                                <Typography sx={{ color: "#b0b0b0" }}>
                                    Remember (coming soon)
                                </Typography>
                            }
                        />

                        <Link
                            sx={{
                                color: "gray",
                                cursor: "pointer",
                                fontWeight: 500,
                            }}
                            href="/forgot-password/individual"
                        >
                            Forgot your password?
                        </Link>
                    </Box>

                    {/* Sign in Button */}
                    <Button
                    onClick={handleLogin}
                        fullWidth
                        sx={{
                            backgroundColor: "#8c79c9",
                            color: "#fff",
                            borderRadius: 4,
                            py: 1.3,
                            fontSize: 16,
                            textTransform: "none",
                            mb: 3,
                            "&:hover": {
                                backgroundColor: "#7a66bb",
                            },
                        }}
                    >
                        Sign in
                    </Button>

                    {/* Footer Text */}
                    <Typography
                        sx={{
                            color: "#5f5f5f",
                            lineHeight: 1.6,
                        }}
                    >
                        If you don't have an account,{" "}
                        <Link
                            component="a"
                            sx={{
                                color: "gray",
                                cursor: "pointer",
                                fontWeight: 500,
                            }}
                            href="/volunteer_register"
                        >
                            register here
                        </Link>
                        . Your account must be approved by admin to sign in.
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
