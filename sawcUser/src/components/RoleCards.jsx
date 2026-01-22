import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import CircleIcon from "@mui/icons-material/Circle";

const helpCards = [
  {
    title: "See help requests in your city",
    subtitle: "Browse active posts from people in your city who need help for animals. Each post shows location, type of issue and contact details so NGOs and volunteers can quickly decide if they can handle it.",
    bullets: [
      "Filter by city and category",
      "See which cases are open / being handled / resolved",
      "Ideal for NGOs & rescuers to pick cases"
    ],
    button: { text: "View Help Posts in Your City", href: "/help-request" },
    tag: "FOR EVERYONE",
  },
  {
    title: "Post a help request",
    subtitle: "Anyone can create a help post – no registration required. Just share what happened, where it is, and how you can be contacted. Local NGOs and volunteers can then mark the case as 'Handling' and coordinate with you.",
    bullets: [
      "Simple form for rescue / cruelty / feeding etc.",
      "Your city’s helpers can see it instantly",
      "After resolution, you can rate the helper"
    ],
    button: { text: "Post a Help Request", href: "/help" },
    tag: "NO LOGIN NEEDED",
  },
  {
    title: "Take responsibility & get rated",
    subtitle: "Logged-in NGOs and individual volunteers can mark a post as “I will handle this”, update the status and complete the case. Once marked resolved, the common user receives a rating link for transparent feedback.",
    bullets: [
      "Claim cases you are actually handling",
      "Build public trust with real ratings",
      "See all cases you have resolved over time"
    ],
    button: { text: "Login as NGO or individual to start handling help posts.", variant: "text" },
    tag: "FOR NGOS & VOLUNTEERS",
  },
];

export default function HelpBoardPreview() {
  return (
    <Box sx={{ py: 6, px: 3, textAlign: "center", backgroundColor: "#f7f5ff",borderRadius:"3%" }}>
      <Typography variant="overline" sx={{ color: "#6366f1", mb: 1, fontWeight: 600 }}>
        HELP BOARD
      </Typography>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
        Post & respond to real-time animal help requests
      </Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", maxWidth: 600, mx: "auto", mb: 5 }}>
        Even if you are not registered on SAWC, you can still raise a help request for <b>rescue, cruelty, feeding, accident, medical emergency</b> and more. Nearby NGOs and volunteers can see these posts city-wise and take responsibility.
      </Typography>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, justifyContent: "center" }}>
        {helpCards.map((card, i) => (
          <Paper
            key={i}
            sx={{
              flex: "1 1 300px",
              maxWidth: 420,
              p: 3,
              textAlign: "left",
              borderRadius: 5,
              backgroundColor: "white",
            }}
          >
            <Typography variant="overline" sx={{ color: "#6366f1", mb: 1, fontWeight: 600 }}>
              {card.tag}
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              {card.title}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
              {card.subtitle}
            </Typography>

            <List dense>
              {card.bullets.map((b, idx) => (
                <ListItem key={idx} sx={{ py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 30, color: "#6366f1", fontSize: "0.8rem" }}>
                    <CircleIcon sx={{ fontSize: "0.5rem" }} />
                  </ListItemIcon>
                  <ListItemText primary={b} primaryTypographyProps={{ fontSize: "0.875rem" }} />
                </ListItem>
              ))}
            </List>

            <Button
              variant={card.button.variant || "contained"}
              sx={{ mt: 2, }}
              href={card.button.href}
              fullWidth
            >
              {card.button.text}
            </Button>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}
