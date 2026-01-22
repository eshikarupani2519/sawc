import React from "react";
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Button,
} from "@mui/material";

const data = [
    {
        tag: "🚑 Emergency & Rescue Response",
        title: "When lives depend on minutes — we move.",
        desc:
            "Our responders and rescuers are mapped to locations for quick action. From roadside trauma to abandoned pups — we get help to the right hands, fast.",
    },
    {
        tag: "🏡 Adoption & Foster Movement",
        title: "Homes heal more than medicine ever can.",
        desc:
            "We showcase animals waiting for love and connect them with verified, compassionate adopters & foster families. A second chance becomes a new beginning.",
    },
    {
        tag: "🤝 Volunteer Network",
        title: "Many hands. One purpose.",
        desc:
            "Feeders, rescuers, NGOs, transporters, vets — we unite them all. Collaboration means faster help, bigger reach, and zero animal left unseen.",
    },
    {
        tag: "📢 Awareness & Training",
        title: "Because compassion grows when taught.",
        desc:
            "We host sessions, workshops, community drives — instilling empathy, first-aid skills and responsible coexistence with strays.",
    },
    {
        tag: "🍽️ Feeding & Care Drives",
        title: "Some heroes have bowls instead of capes.",
        desc:
            "Daily feeding teams ensure no stray sleeps hungry. Water stations, blankets, shelters — survival begins with dignity.",
    },
    {
        tag: "💊 Medical Aid & Treatment",
        title: "Medicine saves. Care completes recovery.",
        desc:
            "We help raise funds, connect vets, and supply medication. Injured animals deserve more than pain — they deserve healing.",
    },
];

export default function Services() {
    return (
        <Box
            sx={{
                mx: "auto",
                px: { xs: 2, md: 3 },
                py: { xs: 6, md: 8 },
            }}
        >
            {/* Header */}
            <Typography
                sx={{
                    fontSize: { xs: "1.7rem", md: "2.5rem" },
                    fontWeight: 700,
                    lineHeight: 1.2,
                    mb: 1,
                }}
            >
                We Don’t Just Talk About Change — We Make It Happen.
            </Typography>

            <Typography
                sx={{
                    
                    color: "#6b7280",
                    fontSize: "1.1rem",
                    mb: 5,
                }}
            >
                Every rescue, every adoption, every meal served — is a heartbeat we
                save. We are a people-powered animal welfare system built for speed,
                kindness and impact.
            </Typography>

            {/* Cards */}
            <Grid spacing={3} sx={{ display: "flex",flexDirection:{xs:"column",md:"row"}, flexWrap: "wrap",justifyContent:"space-evenly",alignItems:{xs:"center",md:"flex-start"} }}>
                {data.map((item, index) => (
                    <Grid item xs={12} md={3} key={index} sx={{width:{xs:"95%",md: "30%"},marginBottom:"20px"}}>
                        <Card
                            elevation={0}
                            sx={{
                                
                                height:{xs:"fit-content",md: "430px"},
                                borderRadius: "16px",
                                border: "1px solid #f1f5f9",
                                boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                                transition: "all 0.25s ease",
                                cursor: "pointer",

                                "&:hover": {
                                    transform: "translateY(-6px) scale(1.02)",
                                    boxShadow: "0 18px 40px rgba(0,0,0,0.12)",
                                },
                            }}
                        >
                            <CardContent sx={{ p: 3 }}>
                                <Typography
                                    sx={{
                                        fontSize: "1rem",
                                        fontWeight: 600,
                                        color: "#16a34a",
                                        mb: 1,
                                    }}
                                >
                                    {item.tag}
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: "1.5rem",
                                        fontWeight: 700,
                                        lineHeight: 1.3,
                                        mb: 1.5,
                                    }}
                                >
                                    {item.title}
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: "14px",
                                        color: "#6b7280",
                                        lineHeight: 1.6,
                                        textAlign:"center"
                                    }}
                                >
                                    {item.desc}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* CTA */}
            <Box sx={{ textAlign: "center", mt: 4 }}>
                <Typography
                    sx={{
                        fontSize: "1.8rem",
                        fontWeight: 700,
                        mb: 1,
                    }}
                >
                    Be Someone’s Miracle Today.
                </Typography>

                <Typography
                    sx={{
                        color: "#6b7280",
                        fontSize: "1.2rem",
                        mb: 3,
                    }}
                >
                    You can rescue. You can feed. You can foster. Every hand matters —
                    every life counts.
                </Typography>

                <Button
                    variant="contained"
                    sx={{
                        textTransform: "none",
                        borderRadius: "999px",
                        px: 4,
                        py: 1.2,
                        color:"white",
                        fontWeight: 600,
                        backgroundColor: "#297946",
                        "&:hover": {
                            backgroundColor: "#15803d",
                        },
                    }}
                    href="/contact"
                >
                    Join Us
                </Button>
            </Box>
        </Box>
    );
}
