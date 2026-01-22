// HowItWorks.jsx
import React from "react";
import { Box, Typography, Card } from "@mui/material";

const steps = [
  {
    number: "01",
    title: "Create your SAWC profile",
    desc: "Sign up using email or phone and choose whether you’re an individual, NGO, shelter or activist.",
  },
  {
    number: "02",
    title: "Add your details & area",
    desc: "Mention the locations you cover, type of help you offer and how people should contact you.",
  },
  {
    number: "03",
    title: "Get discovered when animals need help",
    desc: "People use SAWC to search by city/area and quickly find the right person or organisation to contact.",
  },
];

const HowItWorks = () => {
  return (
    <Box id="how" sx={{ py: 10, px: 2, textAlign: "center", width: "100%" }} >
      <Typography
        variant="overline"
        sx={{
          color: "#6C63FF",
          fontWeight: 600,
          letterSpacing: 2,
        }}
      >
        HOW IT WORKS
      </Typography>

      <Typography
        variant="h5"
        sx={{ fontWeight: 500, mt: 1, mb: 8 }}
      >
        Getting started takes just a few minutes
      </Typography>

      {/* FLEX ROW for cards  */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-evenly",
          flexWrap:"wrap",
          gap: 4,
          width: "100%",
          px: 4,
        }}
      >
        {steps.map((item) => (
          <Card
            key={item.number}
            sx={{
              // width: "32%",
              flex: "1 1 300px",
              // minWidth: "380px",
              borderRadius: "20px",
              border: "1px solid #E8E4FF",
              boxShadow: "0 10px 20px rgba(0,0,0,0.03)",
              p: 4,
              textAlign: "left",
            }}
          >
            {/* Number Badge */}
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                backgroundColor: "#ECECF8",
                color: "#6C63FF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "700",
                mb: 3,
                fontSize: "16px",
              }}
            >
              {item.number}
            </Box>

            {/* Title */}
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, mb: 1 }}
            >
              {item.title}
            </Typography>

            {/* Description */}
            <Typography variant="body2" sx={{ color: "#555", lineHeight: 1.6 }}>
              {item.desc}
            </Typography>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default HowItWorks;
