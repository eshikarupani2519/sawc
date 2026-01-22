// src/components/TeamSection.jsx
import { Box, Grid, Typography, Avatar, Stack, IconButton } from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import AddIcon from "@mui/icons-material/Add";
import founder from "../assets/founder.png"
import cofounder from "../assets/cofounder.png"
export default function TeamSection() {
  return (
    <Box
      sx={{
        px: { xs: 4, md: 8 },
        py: { xs: 2, md: 10 },
        mx: "auto",
        backgroundColor:"#f8fafc",
       
      }}
    >
      {/* Section Tag */}
      <Box
        sx={{
          background: "#E7F1FF",
          color: "#1A73E8",
          display: "inline-block",
          px: 2,
          py: 0.5,
          borderRadius: "20px",
          fontWeight: 500,
          mb: 2,
        }}
      >
        THE TEAM
      </Box>

      {/* Section Heading */}
      <Typography variant="h5" fontWeight={600} mb={2}>
        People behind SAWC
      </Typography>

      <Typography mb={6}  lineHeight={1.7}>
        SAWC is still young and growing. The project is led by people who have
        actually been on the streets feeding, rescuing and coordinating help
        for animals.
      </Typography>

      {/* Cards */}
      <Grid container spacing={2} sx={{justifyContent:"space-evenly",flexDirection: { xs: "column", md: "row" }}}>
        <Grid item xs={12} md={6} >
          <PersonCard
            image={founder}
            role="FOUNDER | CEO | CTO — SAWC"
            name="Chhote Lal Jatav"
            lines={[
              "Street animal feeder & rescuer",
              "Product vision & community building",
              "Tech & product",
              "Platform development, integrations & connects feeders, rescuers, NGOs",
              "Collects feedback from the ground",
            ]}
            portfolio="https://chhotelaljatav.online/"
            instagram="https://www.instagram.com/chhotelaljatav.online/"
        
          />
        </Grid>

        <Grid item xs={12} md={6} >
          <PersonCard
            image={cofounder}
            role="CHIEF COMMUNITY & OUTREACH OFFICER (CCOO) — SAWC"
            name="Shivam Beniwal Jaat"
            lines={[
              "Street Animal guardian & Animal rights activists",
              "18 years working experience",
              "Public Outreach & Awareness, Community Expansion",
              "Collects feedback from the ground",
            ]}
          />
        </Grid>
      </Grid>

      <Typography mt={6}  lineHeight={1.7}>
        SAWC will always remain a community-first project. As the platform grows,
        more moderators and regional coordinators will be added from real
        rescuers and feeders on the ground.
      </Typography>
    </Box>
  );
}

/* ⭐ Card Component */
function PersonCard({ image, role, name, lines ,portfolio,instagram}) {
  return (
    <Box
      sx={{
        // width:"48%",
        background: "white",
        borderRadius: "20px",
        boxShadow: "0 4px 25px rgba(0,0,0,0.06)",
        p: 4,
        textAlign: "center",
      }}
    >
    
      <Box
        sx={{
          width: 120,
          height: 120,
          borderRadius: "50%",
          mx: "auto",
          mb: 2,
          background: "light-gray",
          padding: "4px",
        }}
      >
        <Avatar
          src={image}
          alt={name}
          sx={{ width: "100%", height: "100%" }}
        />
      </Box>

      <Typography
        sx={{
          fontSize: 14,
          color: "#1A73E8",
          fontWeight: 700,
          textTransform: "uppercase",
          mb: 1,
        }}
      >
        {role}
      </Typography>

      <Typography variant="h6" fontWeight={700} mb={1.5}>
        {name}
      </Typography>

      <Stack spacing={0.5} mb={2}>
        {lines.map((line, i) => (
          <Typography key={i} color="text.secondary" fontSize={14}>
            {line}
          </Typography>
        ))}
      </Stack>

      {/* Icons */}
     
      <Stack  direction="row" justifyContent="center" spacing={2}>
          {portfolio &&(
        <IconButton size="small"  component="a"
              href={portfolio}
              target="_blank">
          <AddIcon fontSize="small" />
        </IconButton>)
      
      }
        
       {instagram &&(
             <IconButton size="small" sx={{ color: "#F06292" }}  component="a"
              href={instagram}
              target="_blank"> 
          <InstagramIcon fontSize="small" />
        </IconButton>)
        }
       
      </Stack>
    </Box>
  );
}
