import React from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Button,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import sawcLogo from "../assets/sawcLogo.png";

export default function Header() {
    const [open, setOpen] = React.useState(false);
    const navigate = useNavigate();

    const navItems = [
        { label: "About", to: "/about" },
        { label: "Services", to: "/services" },
        { label: "How It Works", to: "/#how" },
        { label: "Contact Us", to: "/contact" },
        { label: "Career", to: "/career" },
    ];

    return (
        <>
            <AppBar
                position="sticky"
                color="primary"
                sx={{ boxShadow: "none", borderBottom: "1px solid gray", maxWidth:"98vw"}}
            >
                <Toolbar sx={{ minHeight: 72, maxWidth:"98vw" }}>
                    {/* Logo */}
                    <Box
                        component={RouterLink}
                        to="/"
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.7,
                            textDecoration: "none",
                            color: "inherit",
                            flexGrow: 1,
                        }}
                    >
                        <img
                            src={sawcLogo}
                            alt="SAWC"
                            height={50}
                            width={50}
                            style={{ borderRadius: "50%" }}
                        />

                        <Box sx={{ lineHeight: 1.2 }}>
                            <Typography sx={{ fontWeight: 600, fontSize: "0.9rem" }}>
                                SAWC
                            </Typography>
                            <Typography sx={{ fontSize: "0.75rem", color: "gray" }}>
                                Selfless Animal Welfare Community
                            </Typography>
                        </Box>
                    </Box>

                    {/* Desktop Nav */}
                    <Box
                        sx={{
                            display: { xs: "none", sm: "none",md:"flex" },
                            alignItems: "center",
                            gap: 1.5,
                            maxWidth:"98vw"

                            //   flexWrap: "wrap",
                        }}
                    >
                        {navItems.map((item) => (
                            <Button
                                key={item.label}
                                component={RouterLink}
                                to={item.to}
                                sx={{
                                    color: "black",
                                    fontSize: "0.9rem",
                                    textTransform: "none",
                                    px: 1,
                                    // minWidth: 0,           // 👈 allows shrink
                                    // flexShrink: 1,         // 👈 allows shrink
                                    // whiteSpace: "normal",  // 👈 allows wrap
                                    // wordBreak: "break-word",
                                }}
                            >
                                {item.label}
                            </Button>
                        ))}

                        <Button
                            variant="contained"
                            sx={{
                                borderRadius: "50px",
                                color: "#4b5563",
                                border: "1px solid #4b5563",
                                px: 1.5,
                                py: 0.6,
                                fontWeight: 600,
                                fontSize: "0.9rem",
                                textTransform: "none",
                                "&:hover": {
                                    backgroundColor: "#4b5563",
                                    color: "white",
                                },
                            }}
                            onClick={() => navigate("/NGOLogin")}
                        >
                            NGO Login
                        </Button>

                        <Button
                            variant="contained"
                            sx={{
                                borderRadius: "50px",
                                backgroundColor: "#2563eb",
                                color: "white",
                                px: 1.5,
                                py: 0.6,
                                fontSize: "0.9rem",
                                fontWeight: 600,
                                textTransform: "none",
                                "&:hover": {
                                    color: "black",
                                },
                            }}
                            onClick={() => navigate("/IndividualLogin")}
                        >
                            Individual Login
                        </Button>
                    </Box>

                    {/* Mobile Menu */}
                    <IconButton
                        color="inherit"
                        sx={{ display: { md: "none" } }}
                        onClick={() => setOpen(true)}
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            {/* Drawer */}
            <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
                <List sx={{ width: 240 }}>
                    {navItems.map((n) => (
                        <ListItem
                            button
                            key={n.label}
                            component={RouterLink}
                            to={n.to}
                            onClick={() => setOpen(false)}
                        >
                            <ListItemText primary={n.label} />
                        </ListItem>
                    ))}
                    <Button
                            variant="contained"
                            sx={{
                                borderRadius: "50px",
                                color: "#4b5563",
                                border: "1px solid #4b5563",
                                px: 1.5,
                                py: 0.6,
                                fontWeight: 600,
                                fontSize: "0.9rem",
                                textTransform: "none",
                                marginBottom:"10px",
                                "&:hover": {
                                    backgroundColor: "#4b5563",
                                    color: "white",
                                },
                            }}
                            onClick={() => navigate("/NGOLogin")}
                        >
                            NGO Login
                        </Button>

                        <Button
                            variant="contained"
                            sx={{
                                borderRadius: "50px",
                                backgroundColor: "#2563eb",
                                color: "white",
                                px: 1.5,
                                py: 0.6,
                                fontSize: "0.9rem",
                                fontWeight: 600,
                                textTransform: "none",
                                "&:hover": {
                                    color: "black",
                                },
                            }}
                            onClick={() => navigate("/IndividualLogin")}
                        >
                            Individual Login
                        </Button>
                </List>
            </Drawer>
        </>
    );
}
