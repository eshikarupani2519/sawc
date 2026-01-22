// src/components/MissionSection.jsx
import { Box, Grid, Stack, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";

export default function MissionSection() {
    return (
        <Box
            sx={{
                px: { xs: 2, md: 8 },
                py: { xs: 2, md: 10 },

                
                // mx: "auto",
               
            }}
        >
            <Grid container spacing={1} sx={{display:"flex",flexDirection:{xs:"column",md:"row"}}}>
                {/* LEFT COLUMN */}
                <Grid item xs={12} md={6}  sx={{ width: {xs:"98%",md:"48%"} }}>
                    <Typography variant="h4" fontSize={28} fontWeight={600} mb={3} >
                        Our mission
                    </Typography>

                    <Typography mb={3} >
                        
                        Every day, countless animals suffer on streets, in backyards and in hidden corners of our cities.
                        There are incredible people trying to help – but they are often invisible or disconnected.
                    
                    </Typography>

                    <Typography mb={5} >
                        
                        SAWC exists to give them a common identity and a simple tool:
                        a verified directory where anyone can quickly find the right person or organisation to help an animal in need.
                    
                    </Typography>

                    <Typography variant="h4" fontSize={28} fontWeight={600} mb={3}>
                        What we’re building
                    </Typography>

                    <Stack spacing={2} textAlign={"center"}>
                        <Typography>A map of trusted <strong>feeders, rescuers, NGOs and shelters</strong>.</Typography>
                        <Typography>Clear profiles with <strong>areas, availability and services</strong>.</Typography>
                        <Typography>A way for the public to find help easily.</Typography>
                        <Typography>A supportive, non-judgemental space.</Typography>
                    </Stack>
                </Grid>

                {/* RIGHT COLUMN — TIMELINE */}
                <Grid item xs={12} md={6} sx={{ width: {xs:"98%",md:"48%"} }}>
                    <Typography variant="h4" fontSize={28} fontWeight={600} mb={4} mt={4}>
                        How it started
                    </Typography>

                    <TimelineItem
                        title="Real street experience"
                        subtitle="Feeding & rescuing on the ground"
                        text="SAWC began with personal experiences of feeding and rescuing animals — the confusion of “who to call” during emergencies was constant."
                        isLast={false}
                    />

                    <TimelineItem
                        title="Need for one common place"
                        subtitle="Too many scattered contacts & groups"
                        text="Numbers were saved in phones and WhatsApp groups — but nothing was searchable or structured for people outside those circles."
                        isLast={false}
                    />

                    <TimelineItem
                        title="SAWC directory idea"
                        subtitle="From chaos to a simple directory"
                        text="The idea of a transparent, searchable, community-driven directory became SAWC."
                        isLast
                    />
                </Grid>
            </Grid>
        </Box>
    );
}

function TimelineItem({ title, subtitle, text, isLast }) {
    return (
        <Box sx={{ display: "flex", position: "relative", mb: 6 }}>
            {/* LEFT TIMELINE COLUMN */}
            <Box sx={{ position: "relative", mr: 3 }}>
                {/* Check-circle */}
                <Box
                    sx={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        border: "2px solid #1A73E8",
                        backgroundColor: "#1A73E8",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                        zIndex: 2,
                    }}
                >
                    {/* <CheckIcon sx={{ fontSize: 16, color: "#1A73E8" }} /> */}
                </Box>

                {/* Connecting line */}
                {!isLast && (
                    <Box
                        sx={{
                            position: "absolute",
                            top: 14,
                            left: "50%",
                            width: 2,
                            height: "calc(100% + 180px)",
                            bgcolor: "#cccccc",
                            transform: "translateX(-50%)",
                        }}
                    />
                )}
            </Box>

            {/* RIGHT CONTENT */}
            <Box>
                <Typography variant="h6" fontSize={18} fontWeight={500}>
                    {title}
                </Typography>

                <Typography color="text.secondary" >
                    {subtitle}
                </Typography>

                <Typography mt={1.5} lineHeight={1.7}>
                    {text}
                </Typography>
            </Box>
        </Box>
    );
}
