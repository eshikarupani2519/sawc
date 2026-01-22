import React from "react";
import { Box, Typography, Container} from "@mui/material";

const AboutFounder = () => {
    return (
       
            <Box sx={{ width: "100%", bgcolor: "#f8fafc", py: { xs: 4, md: 6 } }}>
                <Container maxWidth="lg" sx={{ width: "90%" }}>

                    {/* Top Tag */}
                    <Box
                        sx={{
                            display: "inline-block",
                            px: 2,
                            py: 0.5,
                            borderRadius: "16px",
                            bgcolor: "#e0ecff",
                            color: "#3267e3",
                            fontWeight: 600,
                            fontSize: "15px",
                            mb: 2
                        }}
                    >
                        ABOUT SAWC
                    </Box>

                    {/* Main Heading */}
                    <Typography
                        sx={{
                            fontWeight: 700,
                            color: "#0f172a",
                            mb: 2,
                            fontSize: { xs: "35px", md: "40px" },
                            lineHeight: 1.25
                        }}
                    >
                        Selfless Animal Welfare Community
                    </Typography>

                    {/* Subtext Paragraph */}
                    <Typography
                        sx={{
                            fontSize: "20px",
                            color: "#48515f",
                            maxWidth: "780px",
                            lineHeight: "28px",
                            mb: 3
                        }}
                    >
                        SAWC is a community-driven platform that connects feeders, rescuers,
                        NGOs, shelters and activists so that help for animals becomes easier to
                        find, faster to reach and more coordinated.
                    </Typography>

                    {/* Founder Title */}
                    <Typography
                        sx={{
                            fontWeight: 700,
                            color: "#0f172a",
                            fontSize: "20px",
                            mb: 0.5
                        }}
                    >
                        Founded by — Chhote Lal Jatav
                    </Typography>

                    {/* Founder subtitles */}
                    <Typography
                        sx={{
                            color: "#475569",
                            fontSize: "16px",
                            mb: 2
                        }}
                    >
                        Vision • Engineering • Ground Experience
                    </Typography>

                    {/* Founder Description */}
                    <Typography
                        sx={{
                            color: "#475569",
                            fontSize: "18px",
                            // maxWidth: "90%",
                            lineHeight: "28px",
                        }}
                    >
                        SAWC was founded by <strong>Chhote Lal Jatav</strong>, a software engineer
                        with real on-ground experience in feeding, rescuing and supporting street
                        animals. This platform was born from lived reality — seeing animals suffer
                        not because people didn’t care, but because help couldn’t find the
                        helper in time.
                    </Typography>
                </Container>
            </Box>
 
       

    );
};

export default AboutFounder;
