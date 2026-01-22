// WhoCanJoin.jsx
import React from "react";
import { Box, Card, Typography, Grid } from "@mui/material";

const roles = [
  {
    type: "INDIVIDUALS",
    title: "Feeders & Rescuers",
    description:
      "Create a profile with your locality and timings so nearby residents can reach out when an animal around you needs help or food.",
    buttonText: "Join as an individual",
  },
  {
    type: "ORGANISATIONS",
    title: "NGOs & Shelters",
    description:
      "List your organisation, services, emergency numbers and coverage area. Make it easy for the public and other rescuers to find you.",
    buttonText: "List your NGO / shelter",
  },
  {
    type: "COMMUNITY",
    title: "Activists & Campaigners",
    description:
      "Showcase your campaigns, drives and legal/advocacy support so people know where to go for guidance and action.",
    buttonText: "Join the activist network",
  },
];

const WhoCanJoin = () => {
  return (
    <Box
  sx={{borderRadius:"2%",
    backgroundColor: "#F7F5FF",
    py: 10,
    px: 2,
    textAlign: "center",
    width: "100%",
  }}
>
  <Typography
    variant="overline"
    sx={{
      color: "#6C63FF",
      fontWeight: 600,
      letterSpacing: 2,
    }}
  >
    WHO CAN JOIN
  </Typography>

  <Typography variant="h5" sx={{ fontWeight: 500, mt: 1, mb: 6 }}>
    Choose the role that fits you
  </Typography>

  {/* FORCE FLEX ROW LIKE SCREENSHOT */}
  <Box
    sx={{
      display: "flex",
      flexWrap:"wrap",
      justifyContent: "space-evenly",
      gap: 4,
      width: "100%",
      px: 4,
    }}
  >
    {roles.map((role) => (
      <Card
        key={role.type}
        sx={{
          width: "fit-content",              
          // minWidth: "350px", 
          flex: "1 1 300px",         
          borderRadius: 4,
          boxShadow: "0px 12px 24px rgba(0,0,0,0.05)",
          p: 4,
          minHeight: 320,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography
            variant="overline"
            sx={{
              color: "#6C63FF",
              fontWeight: 600,
              mb: 1,
              display: "block",
            }}
          >
            {role.type}
          </Typography>

          <Typography variant="h6" sx={{ fontWeight: 500, mb: 2 }}>
            {role.title}
          </Typography>

          <Typography variant="body2" sx={{ color: "#555" }}>
            {role.description}
          </Typography>
        </Box>

        <Box
          sx={{
            mt: 3,
            backgroundColor: "#ECECF8",
            color: "#6C63FF",
            borderRadius: 2,
            py: 1.5,
            textAlign: "left",
            fontWeight: 600,
            px: 2,
          }}
        >
          👉 {role.buttonText}
        </Box>
      </Card>
    ))}
  </Box>
</Box>

  );
};

export default WhoCanJoin;
