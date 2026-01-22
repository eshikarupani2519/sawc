import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CircleIcon from "@mui/icons-material/Circle";

const leftPoints = [
  "Build a public profile that shows who you are, your area, and the kind of help you provide.",
  "Get contacted faster when animals nearby need food, medical help or rescue.",
  "Collaborate with other rescuers, feeders, activists and shelters instead of working alone.",
  "Share updates, drives and campaigns from one central identity.",
];

const rightPoints = [
  "Street animal feeders",
  "Independent rescuers & first responders",
  "NGOs, trusts & shelters",
  "Vets & para-vets (supporting partners)",
  "Animal rights activists & campaigners",
];

export default function About() {
  return (
    <Box sx={{ py: 6, px: 3, backgroundColor: "#fff", textAlign: "center" }}>
      {/* Header */}
      <Typography variant="overline" sx={{ color: "#6366f1", mb: 1, fontWeight: 600 }}>
        ABOUT SAWC
      </Typography>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
        A shared space for everyone who helps animals
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: "text.secondary", maxWidth: 650, mx: "auto", mb: 5 }}
      >
        SAWC is not another social page. It’s a structured directory where people can quickly find trusted help for animals in distress.
      </Typography>

      {/* Content */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 4,
          justifyContent: "center",
          textAlign: "left",
          maxWidth: 1000,
          mx: "auto",
        }}
      >
        {/* Left Section */}
        <Box sx={{ flex: "1 1 400px" }}>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Selfless Animal Welfare Community (SAWC) connects individuals and organisations working for animals across the country – from one-person rescuers to large NGOs.
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            With SAWC you can:
          </Typography>
          <List dense>
            {leftPoints.map((point, idx) => (
              <ListItem key={idx} sx={{ py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 30, color: "#6366f1", fontSize: "0.8rem" }}>
                  <CheckCircleOutlineIcon sx={{ fontSize: "1rem" }} />
                </ListItemIcon>
                <ListItemText primary={point} primaryTypographyProps={{ fontSize: "0.95rem" }} />
              </ListItem>
            ))}
          </List>
        </Box>

        {/* Right Section */}
        <Paper
          sx={{
            flex: "1 1 300px",
            p: 3,
            borderRadius: 3,
            backgroundColor: "#f7f5ff",
            border: "1px dashed #d3d3f5",
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Who is SAWC for?
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Anyone who takes action for animals:
          </Typography>
          <List dense>
            {rightPoints.map((point, idx) => (
              <ListItem key={idx} sx={{ py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 30, color: "#6366f1", fontSize: "0.7rem" }}>
                  <CircleIcon sx={{ fontSize: "0.5rem" }} />
                </ListItemIcon>
                <ListItemText primary={point} primaryTypographyProps={{ fontSize: "0.875rem" }} />
              </ListItem>
            ))}
          </List>
        </Paper>
      </Box>
    </Box>
  );
}
