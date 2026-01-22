// CallToAction.jsx
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import DogHero from "../assets/DogHero.svg";
const CallToAction = () => {
  return (
    <Box
      sx={{
        width: "100%",
        margin:"auto",
        background: "#7452B7",
        py: 8,
        display: "flex",
        justifyContent: "center",
        // px: 2,
      }}
    >
      {/* White rounded container */}
      <Box
        sx={{
          width: "90%",
          // maxWidth: "1500px",
          background: "white",
          borderRadius: "22px",
          p:{xs:1,md:6} ,
          display: "flex",
          flexDirection:{xs:"column",md:"row-reverse"},
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0px 15px 35px rgba(0,0,0,0.15)",
        }}
      >
        {/* RIGHT IMAGE */}
        <Box
          sx={{
            width: "40%",
            
            display: "flex",
            justifyContent: "center",
          }}
        >
          <img
            src={DogHero} 
            alt="Dog"
            style={{ width: "90%", maxWidth: "420px", }}
          />
        </Box>
        {/* LEFT COLUMN */}
        <Box sx={{ width: "90%",marginTop:{xs:3} }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 500, mb: 2, color: "#1C2733",textAlign:"center" }}
          >
            Ready to be visible when animals need you?
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#5D6470",
              maxWidth: "90%",
              lineHeight: 1.6,
              mb: 4,
              textAlign:"center"
            }}
          >
            Join SAWC today — create your free profile and become part of a
            trusted, verified network of animal helpers across the country.
            Get found faster when animals need urgent help.
          </Typography>

          {/* Rounded Chips */}
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 3 }}>
            <Box
              sx={{
                background: "#F1F3FE",
                width:"100%",
                px: 3,
                textAlign:"center",
                py: 1.2,
                borderRadius: "25px",
                fontWeight: 500,
                color: "#2E3A59",
                fontSize: "15px",
              }}
            >
              Show your area & availability
            </Box>

            <Box
              sx={{
                background: "#F1F3FE",
                px: 3,
                py: 1.2,
                borderRadius: "25px",
                fontWeight: 500,
                color: "#2E3A59",
                fontSize: "15px",
              }}
            >
              Get contacted for rescues & feeding
            </Box>

            <Box
              sx={{
                background: "#F1F3FE",
                px: 3,
                py: 1.2,
                borderRadius: "25px",
                fontWeight: 500,
                color: "#2E3A59",
                fontSize: "15px",
              }}
            >
              Build trust with verified public profiles
            </Box>
          </Box>

          {/* BUTTONS */}
          <Box sx={{ display: "flex", alignItems: "center",justifyContent:"space-around" }}>
            <Button
              variant="contained"
              sx={{
                background: "#057547",
                color:"white",
                textTransform: "none",
                px: 0,
                // py: 1.2,
                fontSize: "16px",
                fontWeight: 600,
                borderRadius: "30px",
                minWidth:"50%",
                textAlign:"center"
              }}
              href="/volunteer_register"
            >
              Join as Individual
            </Button>
            <Button
              variant="contained"
              sx={{
                color: "#057547",
                textTransform: "none",
                px: 0,
                minWidth:"50%",
                py: 1.2,
                fontSize: "16px",
                fontWeight: 600,
                borderRadius: "30px",
                "&:hover": { background: "#04663E",color:"white" },
              }}
              href="/ngo_register"
            >
              List NGO / Shelter
            </Button>

          </Box>
        </Box>

        
      </Box>
    </Box>
  );
};

export default CallToAction;
