import React from "react";
import {
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  Button,
  Divider,
  FormControl,
  InputLabel,
} from "@mui/material";

export default function Help() {
  return (
    <Box sx={{ width: "80%", p: 3,margin:"auto" }}>
      {/* Heading */}
      <Typography fontWeight={600} mb={0.5}>
        Report an animal that needs help
      </Typography>

      <Typography color="text.secondary" mb={3}>
        You don’t need an account. Nearby NGOs and volunteers will see this post
        for your city.
      </Typography>

      {/* Issue */}
      <Typography mb={0.5}>
        What kind of issue? <span style={{ color: "#d32f2f" }}>*</span>
      </Typography>

      <FormControl fullWidth sx={{ mb: 2 }}>
        <Select defaultValue="Rescue / injured">
          <MenuItem value="Rescue / injured">Rescue / injured</MenuItem>
          <MenuItem value="Abandoned">Abandoned</MenuItem>
          <MenuItem value="Sick">Sick</MenuItem>
        </Select>
      </FormControl>

      {/* Short title */}
      <Typography mb={0.5}>
        Short title <span style={{ color: "#d32f2f" }}>*</span>
      </Typography>

      <TextField fullWidth sx={{ mb: 2 }} />

      {/* Details */}
      <Typography mb={0.5}>
        Details <span style={{ color: "#d32f2f" }}>*</span>
      </Typography>

      <TextField
        fullWidth
        multiline
        minRows={4}
        sx={{ mb: 3 }}
      />

      {/* Location */}
      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <FormControl fullWidth>
          <InputLabel>Select Country</InputLabel>
          <Select label="Select Country">
            <MenuItem value="">Select Country</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel>Select State</InputLabel>
          <Select label="Select State">
            <MenuItem value="">Select State</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel>Select City</InputLabel>
          <Select label="Select City">
            <MenuItem value="">Select City</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Area */}
      <Typography mb={0.5}>Area / Landmark</Typography>
      <TextField
        fullWidth
        placeholder="e.g. Near XYZ Temple, Sector 10"
        sx={{ mb: 3 }}
      />

      <Divider sx={{ mb: 3 }} />

      {/* Contact section */}
      <Typography fontWeight={600} mb={2}>
        How can helpers contact you?
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <Box flex={1}>
          <Typography mb={0.5}>
            Your name <span style={{ color: "#d32f2f" }}>*</span>
          </Typography>
          <TextField fullWidth />
        </Box>

        <Box flex={1}>
          <Typography mb={0.5}>
            Phone number <span style={{ color: "#d32f2f" }}>*</span>
          </Typography>
          <TextField fullWidth />
        </Box>
      </Box>

      {/* Email */}
      <Typography mb={0.5}>Email (optional)</Typography>
      <TextField fullWidth sx={{ mb: 2 }} />

      {/* Photo */}
      <Typography mb={0.5}>Photo (optional)</Typography>
      <Button
        variant="outlined"
        component="label"
        sx={{ mb: 0.5,color:"black" }}
      >
        
        {/* <input type="file"  /> */}
        <input type="file" name="" id="" />
      </Button>

      <Typography color="text.secondary" mb={3}>
        If safe, add a clear photo of the animal or location.
      </Typography>

      {/* Submit */}
      <Button
        variant="contained"
        sx={{
          textTransform: "none",
          borderRadius: "20px",
          px: 3,
          backgroundColor:"#8672c7",color:"white"
        }}
      >
        Submit Request
      </Button>
    </Box>
  );
}
