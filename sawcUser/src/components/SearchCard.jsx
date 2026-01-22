import React, { useState } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  Divider,
  useTheme,
  useMediaQuery,
} from "@mui/material";


const COLORS = {
  primaryGreen: "#006951",
  lightBlueBg: "#eef4ff",
  cardBg: "#f8fafc",
  textMain: "#0f1724",
  textSecondary: "#64748b",
  borderLight: "#e6eefc",
};

const InfoCard = ({ label, value, accent = "#3b82f6" }) => (
  <Box sx={{ flex: 1, minWidth: 200 }}>
    <Typography sx={{ fontSize: 12, color: COLORS.textSecondary, mb: 0.5 }}>{label}</Typography>
    <Box
      sx={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        px: 2,
        py: 1.2,
        background: COLORS.cardBg,
        border: `1px solid ${COLORS.borderLight}`,
        borderRadius: 2,
        overflow: "hidden",
        height: 56,
      }}
    >
      <Box
        component="span"
        sx={{
          position: "absolute",
          left: 8,
          top: "18%",
          bottom: "18%",
          width: 4,
          borderRadius: "2px",
          background: accent,
        }}
      />
      <Typography sx={{ fontWeight: 600, fontSize: 15, ml: 3 }}>{value}</Typography>
    </Box>
  </Box>
);

export default function SearchCard() {
  const [tab, setTab] = useState("NGO");
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ width: "100%", display: "flex", justifyContent: "center", background: "transparent" }}>
      <Container maxWidth={false} sx={{ width: "95%", px: { xs: 2, md: 4 }, py: { xs: 3, md: 6 }, boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}>
        {/* Header */}
        <Container sx={{ display: "flex",flexDirection:{xs:"column",md:"row"}, width: "100%", justifyContent: "space-between" }}>
          <Box sx={{ mb: { xs: 3, md: 4 }, width: {xs:"90%",md:"35%"} }}>
            <Typography sx={{ fontSize: { xs: 20, md: 28 }, fontWeight: 700, color: COLORS.textMain, lineHeight: "2rem" }}>Find verified helpers near you</Typography>
            <Typography sx={{ mt: 0.5, color: COLORS.textSecondary, fontSize: { xs: 13, md: 15 }, maxWidth: 760 }}>
              Quickly find NGOs, shelters, rescuers and feeders in your city — filter by location, role or category.
            </Typography>
          </Box>
          <Grid item xs={12} md={5.6} sx={{ width:{ xs:"110%",md:"60%" }}}>
            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
              <TextField
                fullWidth
                placeholder="Search name, email or keywords..."
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    height: 48,
                    background: "#fff",
                  },
                }}
              />
              <Button
                variant="contained"
                sx={{
                  bgcolor: COLORS.primaryGreen,
                  '&:hover': { bgcolor: "#005a45" },
                  height: 48,
                  px: 3,
                  color:"white",
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 700,
                }}
              >
                Search
              </Button>
              <Button sx={{ height: 48, textTransform: 'none', fontWeight: 700, color: COLORS.textMain }}>Clear</Button>
            </Box>
          </Grid>
        </Container>



        {/* Top row: 3 info cards + search */}
        <Container spacing={2}  sx={{ alignItems:"center",mb: { xs: 3, md: 4 }, display: "flex", justifyContent: "space-between",flexWrap:{xs:"wrap",md:"nowrap"} }}>
          <Container sx={{ display: "flex",flexWrap:"wrap" }}>
            <Grid item xs={12} md={2.2} sx={{ marginRight: "5px" }}>
              <InfoCard label="Search mode" value="NGO + Individuals" accent="#3b82f6" />
            </Grid>

            <Grid item xs={12} md={2.2}>
              <InfoCard label="Default scope" value="City-wise results" accent="#06b6d4" />
            </Grid>
          </Container>


          <Grid item xs={12} md={2.2}>
            <InfoCard label="Safety" value="Verified listings highlighted" accent="#f97316" />
          </Grid>
        </Container>

        {/* Tabs */}
        <Box sx={{ display: "flex", gap: 1, mb: { xs: 2, md: 3 } }}>
          <Box
            onClick={() => setTab("NGO")}
            sx={{
              px: 3,
              py: 0.9,
              borderRadius: 2,
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: 15,
              color: tab === 'NGO' ? '#2563eb' : COLORS.textSecondary,
              background: tab === 'NGO' ? COLORS.lightBlueBg : 'transparent',
              boxShadow: tab === 'NGO' ? '0 8px 20px rgba(37,99,235,0.08)' : 'none',
            }}
          >
            NGO Search
          </Box>

          <Box
            onClick={() => setTab("Individual")}
            sx={{
              px: 3,
              py: 0.9,
              borderRadius: 2,
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: 15,
              color: tab === 'Individual' ? '#2563eb' : COLORS.textSecondary,
              background: tab === 'Individual' ? COLORS.lightBlueBg : 'transparent',
              boxShadow: tab === 'Individual' ? '0 8px 20px rgba(37,99,235,0.08)' : 'none',
            }}
          >
            Individual Search
          </Box>
        </Box>

        {/* Form */}
        <Grid  spacing={1} sx={{ mb: { xs: 2, md: 2 },display:"flex",flexDirection:{xs:"column",md:"row"}, gap: 2,flexWrap:"wrap" }}>
          <Grid item xs={12} md={12} sx={{ width: {xs:"90%",md:"30%"} }}>
            <Typography sx={{ fontSize: 14, mb: 0.8, color: COLORS.textMain }}>Country</Typography>
            <Select fullWidth size="small" defaultValue="All Countries" sx={{ borderRadius: 1,marginBottom:1 }}>
              <MenuItem value="All Countries">All Countries</MenuItem>
            </Select>
          </Grid>

          <Grid item xs={12} md={12} sx={{ width: {xs:"90%",md:"30%"} }}>
            <Typography sx={{ fontSize: 14, mb: 0.8, color: COLORS.textMain }}>State</Typography>
            <Select fullWidth size="small" defaultValue="All States" sx={{ borderRadius: 1 ,marginBottom:1}}>
              <MenuItem value="All States">All States</MenuItem>
            </Select>
          </Grid>

          <Grid item xs={12} md={12} sx={{ width: {xs:"90%",md:"30%"} }}>
            <Typography sx={{ fontSize: 14, mb: 0.8, color: COLORS.textMain }}>City</Typography>
            <Select fullWidth size="small" defaultValue="All Cities" sx={{ borderRadius: 1,marginBottom:1 }}>
              <MenuItem value="All Cities">All Cities</MenuItem>
            </Select>
          </Grid>

          <Grid item xs={12} md={8} sx={{ width: {xs:"90%",md:"30%"} }}>
            <Typography sx={{ fontSize: 14, mb: 0.8, color: COLORS.textMain }}>{tab === 'NGO' ? 'Category' : 'Role'}</Typography>
            {tab === 'NGO' ? (
              <TextField fullWidth size="small" placeholder="Rescue, Shelter..." sx={{ '& .MuiOutlinedInput-root': { borderRadius: 1 } }} />
            ) : (
              <Select fullWidth size="small" defaultValue="All Roles" sx={{ borderRadius: 1 }}>
                <MenuItem value="All Roles">All Roles</MenuItem>
              </Select>
            )}
          </Grid>


        </Grid>
        <Grid item xs={12} md={4} sx={{ display: 'flex', alignItems: 'center',}}>
          <Box sx={{ width: '100%', display: 'flex', gap: 1,justifyContent:"flex-end"  }}>
            <Button
              fullWidth
              variant="contained"
              sx={{width:{xs:"35%",md:"15%"},
                color:"white",
                bgcolor: COLORS.primaryGreen,
                '&:hover': { bgcolor: '#005a45' },
                borderRadius: "30px",
                py: 1.2,
                fontWeight: 700,
                textTransform: 'none',
              }}
            >
              Search {tab === 'NGO' ? 'NGOs' : 'Individuals'}
            </Button>
            <Button sx={{ px: 2, textTransform: 'none', fontWeight: 700,color:"black" }}>Reset</Button>
          </Box>
        </Grid>
        <Divider sx={{ my: 3 }} />
        <Typography sx={{ color: COLORS.textSecondary, fontSize: 14 }}>No search yet — use the forms or quick search above.</Typography>
      </Container>
    </Box >
  );
}
