import { Box, Typography, Button, Stack, Grid } from "@mui/material";

export default function JoinSection() {
  return (
    <Box
      sx={{
        px: { xs: 2, md: 8 },
        py: { xs: 6, md: 10 },
        width: {xs:"100%",md:"80%"},
        borderRadius: "3%",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        mx: "auto",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        alignItems:"center"
      }}
    >
      <Grid sx={{ width: { xs: "95%", md: "60%" } }}>
        {/* Heading */}
        <Typography
          variant="h5"
          fontWeight={600}
          mb={2}
          sx={{ fontSize: { xs: "1.6rem", md: "2.2rem" } }}
        >
          How you can be part of SAWC
        </Typography>

        {/* Description */}
        <Typography mb={4} lineHeight={1.8} color="text.secondary">
          SAWC is powered by people who act. If you are feeding animals,
          rescuing, fostering, running an NGO, shelter or helping in any way –
          we’d be happy to have you listed.
        </Typography>

        <Typography lineHeight={1.8} mb={0.5}>
          Register as an <strong>individual feeder / rescuer</strong>.
        </Typography>
        <Typography lineHeight={1.8} mb={0.5}>
          List your <strong>NGO, trust, shelter or rescue group</strong>.
        </Typography>
        <Typography lineHeight={1.8} mb={6}>
          Help us verify and improve data for your city.
        </Typography>

        

      </Grid>
      <Grid sx={{ padding: "2rem", boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.2)", borderRadius: "20px" }}>
        <Typography variant="h6" fontWeight={700} mb={0.2}>
          Start here
        </Typography>

        <Typography color="text.secondary" mb={1}>
          Choose what describes you best:
        </Typography>

        <Stack spacing={1}>
          {/* Join as Individual */}
          <Button
            fullWidth
            variant="outlined"
            href="/volunteer_register"
            sx={{
              borderRadius: "50px",
              py: 0.3,
              fontSize: 16,
              background: "white",
              color: "black",
              backgroundColor: "#1f7023",
              "&:hover": {
                background: "#4CAF50",
                color: "white",
                borderColor: "#4CAF50",
              },
            }}
          >
            Join as Individual
          </Button>

          {/* List NGO / Shelter */}
          <Button
            fullWidth
            variant="outlined"
            href="/ngo_register"
            sx={{
              borderRadius: "50px",
              py:0.3,
              fontSize: 16,
              background: "white",
              color: "black",
              
              "&:hover": {
                background: "#1E88E5",
                color: "white",
                borderColor: "#1E88E5",
              },
            }}
          >
            List NGO / Shelter
          </Button>
        </Stack>

      </Grid>

    </Box>

  );
}
