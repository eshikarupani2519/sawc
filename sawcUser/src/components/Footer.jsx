// Footer.jsx
import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import Logo from "../assets/sawcLogo.png"
const Footer = () => {
  return (
    <Box
      sx={{
        width: "100%",
        background: "#0F1721",
        color: "#C4C8D0",
        py: 8,
        px: { xs: 3, md: 8 },
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      {/* TOP FOOTER CONTENT */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 6,
        }}
      >
        {/* LEFT COLUMN - LOGO + DESCRIPTION */}
        <Box sx={{ maxWidth: "400px" }}>
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <img
              src={Logo} // replace with your logo path
              alt="SAWC Logo"
              style={{ width: "55px", marginRight: "12px" }}
            />
            <Box>
              <Typography
                sx={{ fontSize: "22px", color: "white", fontWeight: 700, lineHeight: 1 }}
              >
                SAWC
              </Typography>
              <Typography sx={{ color: "#B5BAC3", fontSize: "14px" }}>
                Selfless Animal Welfare Community
              </Typography>
            </Box>
          </Box>

          <Typography sx={{ lineHeight: 1.7, fontSize: "15px",textAlign:"center" }}>
            A community-driven network connecting feeders, rescuers,
            NGOs and animal lovers to make help easier and faster for animals
            in need.
          </Typography>
        </Box>

        {/* CONTACT SECTION */}
        <Box sx={{ minWidth: "280px" }}>
          <Typography
            sx={{ color: "white", fontWeight: 700, fontSize: "18px", mb: 2 }}
          >
            CONTACT
          </Typography>

          <Typography sx={{ color: "#B5BAC3", fontWeight: 600 }}>
            Address:
          </Typography>
          <Typography sx={{ mt: 0.5, mb: 1.5, maxWidth: "260px" }}>
            SAWC – Headquarter  
            Gwalior, Madhya Pradesh, India – 474012  
            India
          </Typography>

          {/* MAIL */}
          <Typography
            component="a"
            href="mailto:info@sawc.in"
            sx={{
              display: "block",
              color: "#C4C8D0",
              mb: 1,
              textDecoration: "none",
              "&:hover": { color: "white" },
            }}
          >
            info@sawc.in
          </Typography>

          {/* PHONE */}
          <Typography
            component="a"
            href="tel:+917222979886"
            sx={{
              display: "block",
              color: "#C4C8D0",
              mb: 1,
              textDecoration: "none",
              "&:hover": { color: "white" },
            }}
          >
            +91 7222 979 886
          </Typography>

          {/* WHATSAPP */}
          <Typography
            component="a"
            href="https://wa.me/917222979886"
            target="_blank"
            rel="noopener"
            sx={{
              display: "block",
              color: "#C4C8D0",
              textDecoration: "none",
              "&:hover": { color: "white" },
            }}
          >
            Send WhatsApp Message
          </Typography>
        </Box>

        {/* LINKS + SOCIAL */}
        <Box sx={{ minWidth: "220px" }}>
          <Typography
            sx={{ color: "white", fontWeight: 700, fontSize: "18px", mb: 2 }}
          >
            LINKS & SOCIAL
          </Typography>

          {/* NAVIGATION LINKS */}
          {[
            { label: "About SAWC", url: "/about" },
            { label: "Who Can Join", url: "/who-can-join" },
            { label: "How It Works", url: "/how-it-works" },
            { label: "Join the Community", url: "/join" },
          ].map((item) => (
            <Typography
              key={item.label}
              component="a"
              href={item.url}
              sx={{
                display: "block",
                mb: 1,
                color: "#C4C8D0",
                textDecoration: "none",
                "&:hover": { color: "white" },
              }}
            >
              {item.label}
            </Typography>
          ))}

          {/* SOCIAL ICONS */}
          <Typography sx={{ mt: 2, mb: 1, fontWeight: 600 }}>
            Follow us:
          </Typography>

          <Box sx={{ display: "flex", gap: 1 }}>
            <IconButton
              component="a"
              href="https://www.instagram.com/sawc.official/"
              target="_blank"
              sx={{ color: "#F06292" }}
            >
              <InstagramIcon />
            </IconButton>

            {/* <IconButton
              component="a"
              href="https://www.linkedin.com/company/sawc-official"
              target="_blank"
              sx={{ color: "white" }}
            >
              <XIcon />
            </IconButton> */}

            <IconButton
              component="a"
              href="https://www.linkedin.com/company/sawc-official"
              target="_blank"
              sx={{ color: "#0A66C2"}}
            >
              <LinkedInIcon />
            </IconButton>
          </Box>
        </Box>
      </Box>

      {/* COPYRIGHT + BOTTOM LINKS */}
      <Box
        sx={{
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          pt: 3,
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography sx={{ fontSize: "14px", color: "#9BA0A8" }}>
          © 2025 SAWC – Selfless Animal Welfare Community. All rights reserved.
        </Typography>

        <Box sx={{ display: "flex", gap: 3 }}>
          <Typography
            component="a"
            href="/privacy-policy"
            sx={{
              fontSize: "14px",
              color: "#C4C8D0",
              textDecoration: "none",
              "&:hover": { color: "white" },
            }}
          >
            Privacy Policy
          </Typography>

          <Typography
            component="a"
            href="/contact"
            sx={{
              fontSize: "14px",
              color: "#C4C8D0",
              textDecoration: "none",
              "&:hover": { color: "white" },
            }}
          >
            Contact
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
