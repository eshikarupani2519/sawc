import React from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  MenuItem,
  Button,
  Paper,
  Chip,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function Contact() {
  const items = [
    {
      q: "What details should I include for a rescue?",
      a: "Share animal type, visible injuries, behaviour (aggressive/calm), exact location, landmark and if possible, a photo or short video link.",
    },
    {
      q: "Can I contact you just to ask how to help strays in my area?",
      a: "Absolutely. We’re happy to guide you with feeding, first-aid basics, vaccination, sterilisation and building a local care network.",
    },
    {
      q: "I want to volunteer but don’t have experience. Is that okay?",
      a: "Yes. Everyone starts somewhere. We’ll help you begin with simple, safe and impactful tasks based on your comfort level.",
    },
  ];

  return (
    <Box
      sx={{
        backgroundColor:"#fafafa",
        mx: "auto",
        px: { xs: 2, md: 3 },
        py: { xs: 6, md: 8 },
      }}
    >
      {/* Header */}
      <Typography
        sx={{
         
          letterSpacing: "1px",
          color: "#16a34a",
          fontWeight: 600,
          mb: 1,
        }}
      >
        CONTACT
      </Typography>

      <Typography
        sx={{
          fontSize: { xs: "1.8rem", md: "2rem" },
          fontWeight: 700,
          lineHeight: 1.2,
          mb: 1,
        }}
      >
        Let’s Get Help Where It’s Needed.
      </Typography>

      <Typography
        sx={{
          color: "#515253",
          
          fontSize: "1rem",
          mb: 5,
        }}
      >
        Whether you’ve spotted an injured animal, want to volunteer, adopt,
        foster, or partner with us — this is where you start. Share a few
        details and our team or nearest volunteers will get back to you as soon
        as possible.
      </Typography>

      <Grid spacing={4} sx={{display:"flex",flexDirection:{xs:"column",md:"row"},justifyContent:"space-evenly"}}>
        {/* Left Form */}
        <Grid item xs={12} md={9}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: "16px",
              border: "1px solid #e5e7eb",
              width:"90%"
            }}
          >
            <Grid container spacing={2} >
              {[
                {
                  label: "I’m reaching out about",
                  type: "select",
                  options: [ "Rescue", "Volunteer", "Adoption"],
                },
                {
                  label: "Urgency",
                  type: "select",
                  options: ["Normal", "Urgent"],
                },
              ].map((field, idx) => (
                <Grid item xs={12} key={idx} sx={{width:"100%"}}>
                  <Typography sx={{ fontSize: "1rem", mb: 0.5,width:"100%",fontWeight:"600" }}>
                    {field.label}
                  </Typography>
                  <TextField select fullWidth size="small" defaultValue="Choose an option" sx={{border:"1px solid gray",borderRadius:"10px"}}>
                    {field.options.map((opt) => (
                      <MenuItem key={opt} value={opt}>
                        {opt}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
              ))}

              {[
                "Your Name",
                "Email",
                "Phone / WhatsApp",
                "City & Area",
              ].map((label) => (
                <Grid item xs={12} key={label} sx={{width:"100%"}}>
                  <Typography sx={{ fontSize: "1rem", mb: 0.5,fontWeight:"600" }}>
                    {label}
                  </Typography>
                  <TextField fullWidth size="small" sx={{border:"1px solid gray",borderRadius:"10px"}}/>
                </Grid>
              ))}

              <Grid item xs={12} sx={{width:"100%"}}>
                <Typography sx={{ fontSize: "1rem", mb: 0.5,fontWeight:"600" }}>
                  How can we help?
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  minRows={4}
                  maxRows={8}
                  sx={{border:"1px solid gray",borderRadius:"10px"}}
                  placeholder="Share details like animal type, visible injury, exact location, photos link if any..."
                />
              </Grid>

              <Grid item xs={12}>
                <Box
                  sx={{
                    border: "1px solid #d1d5db",
                    borderRadius: "6px",
                    p: 1.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: 18,
                      height: 18,
                      border: "2px solid #16a34a",
                      borderRadius: "2px",
                    }}
                  />
                  <Typography sx={{ fontSize: "1rem" }}>
                    I’m not a robot
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12}>
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "#268649",
                    borderRadius: "999px",
                    textTransform: "none",
                    color:"white",
                    fontWeight: 600,
                    px: 4,
                    "&:hover": {
                      backgroundColor: "#15803d",
                    },
                  }}
                >
                  Send Message
                </Button>
              </Grid>
              <Typography sx={{ fontSize: "0.8rem",color:"#515253" }}>
                   By submitting, you agree that we may contact you using the details provided to coordinate help or share updates.
                  </Typography>
    
            </Grid>
          </Paper>
        </Grid>

        {/* Right Info */}
        <Grid item xs={12} md={5} mt={4}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: "18px",
              border: "1px solid #e5e7eb",
             backgroundColor:"white",
            }}
          >
            <Chip
              label="QUICK HELP & INFO"
              size="small"
              sx={{
                mb: 2,
                backgroundColor: "#dcfce7",
                color: "#166534",
                fontWeight: 600,
              }}
            />
            <Typography sx={{ fontSize: "1rem", fontWeight: 700, mb: 0.5 }}>
              RESCUE / EMERGENCY
            </Typography>
            <Typography sx={{ fontSize: "1rem", mb: 2 }}>
              If it’s an urgent case, please fill the form and{" "}
              <strong>call / WhatsApp:</strong>{" "}
              <strong>+91-7229798886</strong>
            </Typography>

            <Typography sx={{ fontSize: "1rem", fontWeight: 500 ,color:"gray"}}>
              EMAIL
            </Typography>
            <Typography sx={{ fontSize: "1rem", mb: 1,wordBreak:"break-all" }}>
              selflessanimalwelfarecommunity@gmail.com
            </Typography>

            <Typography sx={{ fontSize: "1rem", fontWeight: 500 ,color:"gray" }}>
              VOLUNTEERS & PARTNERSHIPS
            </Typography>
            <Typography sx={{ fontSize: "1rem", mb: 2,wordBreak:"break-all" }}>
              selflessanimalwelfarecommunity@gmail.com
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
              {[
                "Rescue Coordination",
                "Foster & Adoption",
                "Feeding Drives",
                "NGO & Brand Partners",
              ].map((item) => (
                <Chip key={item} label={item} size="small" />
              ))}
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography sx={{ fontSize: "1rem", fontWeight: 500 ,color:"gray"}}>
              OUR HEADQUARTER LOCATION
            </Typography>
            <Typography sx={{ fontSize: "1rem", mb: 2 }}>
              Gwalior, Madhya Pradesh, India <br />
              (Remote & network-based support across multiple cities)
            </Typography>

            <Typography sx={{ fontSize: "14px", fontWeight: 700, mb: 1.5 }}>
              Quick Answers
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.75 }}>
              {items.map((item, i) => (
                <Accordion
                  key={i}
                  elevation={0}
                  sx={{
                    borderRadius: "16px",
                    border: "1px solid #e5e7eb",
                    backgroundColor: "#ffffff",
                    "&:before": { display: "none" },
                    overflow: "hidden",
                    transition: "all 0.3s ease",
                    "&.Mui-expanded": {
                      boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
                    },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    sx={{
                      px: 2.5,
                      py: 2,
                      "& .MuiAccordionSummary-content": {
                        margin: 0,
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "#111827",
                      }}
                    >
                      {item.q}
                    </Typography>
                  </AccordionSummary>

                  <AccordionDetails
                    sx={{
                      px: 2.5,
                      pb: 2.5,
                      pt: 0,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "14px",
                        color: "#6b7280",
                        lineHeight: 1.7,
                      }}
                    >
                      {item.a}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
