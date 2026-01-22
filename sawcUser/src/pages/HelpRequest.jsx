import React from "react";
import {
  Box,
  Typography,
  Select,
  MenuItem,
  Button,
  Chip,
  Divider,
  Paper,
  FormControl,
} from "@mui/material";

export default function HelpRequest() {
  return (
    <Box sx={{ width: "100%", p: 3 }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Typography fontSize="2rem" fontWeight={600}>Help requests</Typography>

        <Button
          variant="contained"
          sx={{
            borderRadius: "24px",
            textTransform: "none",
            px: 3,
            backgroundColor: "#8672c7", color: "white"
          }}
          href="/help"
        >
          Report an animal
        </Button>
      </Box>

      {/* Filters */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          alignItems: "flex-end",
          flexWrap:"wrap",
          mb: 3,
        }}
      >
        <Box flex={1} sx={{}}>
          <Typography mb={0.5}>Country</Typography>
          <FormControl fullWidth>
            <Select defaultValue="All countries">
              <MenuItem value="All countries">All countries</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Box flex={1}>
          <Typography mb={0.5}>State</Typography>
          <FormControl fullWidth>
            <Select defaultValue="All states">
              <MenuItem value="All states">All states</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Box flex={1}>
          <Typography mb={0.5}>City</Typography>
          <FormControl fullWidth>
            <Select defaultValue="All cities">
              <MenuItem value="All cities">All cities</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ width: 200 }}>
          <Typography mb={0.5}>Status</Typography>
          <FormControl fullWidth>
            <Select defaultValue="Open">
              <MenuItem value="Open">Open</MenuItem>
              <MenuItem value="Closed">Closed</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Button
          sx={{
            borderRadius: "24px",
            height: 40,
            mt: "22px",
            textTransform: "none",
            fontWeight: 600,
            color: "black", fontSize: "1rem",
            ":hover": {
              backgroundColor: "#007aff", color: "white"
            }
          }}
        >
          Go
        </Button>
      </Box>

      {/* Card */}
      <Paper
        variant="outlined"
        sx={{
          p: 3,
          borderRadius: "8px",
        }}
      >
        {/* Top row */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mb: 1.5,
          }}
        >
          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            <Chip
              label="Cruelty"
              sx={{
                backgroundColor: "#6c757d",
                color: "#fff",
                fontWeight: 600,
              }}
            />

            <Typography fontWeight={600}>
              3 adult female and their babies
            </Typography>
          </Box>

          <Typography color="text.secondary">
            10 Dec 2025 15:24
          </Typography>
        </Box>

        {/* Location */}
        <Typography color="text.secondary" mb={2}>
          Hazira ,gadhai pura, shri krishna nagar – Gwalior, Madhya Pradesh, India
        </Typography>

        {/* Description */}
        <Typography mb={1}>
          In my area 3 adult female birth babies in last month .some people beat
          him badly,
        </Typography>

        <Typography mb={2}>
          They are in very poor condition , i was feeding him and people was
          arguing me why are u feed them
        </Typography>

        {/* Status */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography fontWeight={600}>Status:</Typography>
          <Chip
            label="Open"
            sx={{
              backgroundColor: "#fbbc04",
              fontWeight: 600,
            }}
          />
        </Box>
      </Paper>
    </Box>
  );
}
