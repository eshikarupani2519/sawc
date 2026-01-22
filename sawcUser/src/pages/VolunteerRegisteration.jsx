import React from "react";
import { useState } from "react";
import axios from "axios";

import {
    Box,
    Typography,
    TextField,
    Select,
    MenuItem,
    Button,
    Paper,
    FormControl,
    Checkbox,
    FormControlLabel,
} from "@mui/material";

export default function VolunteerRegistration() {
    const url=import.meta.env.VITE_API_URL;
    const [form, setForm] = useState({
        role: "Feeder",
        title: "Mr",
        firstName: "e",
        lastName: "e",
        email: "e@gmail.com",
        phone: "1234567890",
        postalCode: "",
        country: "India",
        state: "Maharashtra",
        city: "Ulhasnagar",
        address: "apt",
        skills: "",
        availability: "",
        workAreas: "",
        website: "",
        facebook: "",
        instagram: "",
        linkedGroup: false,
        password: "e",
        confirmPassword: "e",
    });

    const [files, setFiles] = useState({
        avatar: null,
        gallery: [],
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleCheckbox = (e) => {
        setForm((prev) => ({ ...prev, linkedGroup: e.target.checked }));
    };

    const handleAvatar = (e) => {
        setFiles((prev) => ({ ...prev, avatar: e.target.files[0] }));
    };

    const handleGallery = (e) => {
        setFiles((prev) => ({ ...prev, gallery: [...e.target.files] }));
    };
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const handleSubmit = async () => {
        try {
            setLoading(true);
            setError("");

            const formData = buildVolunteerPayload();
            console.log("FORM DATA ↓↓↓");
            for (let pair of formData.entries()) {
                console.log(pair[0], pair[1]);
            }
            if (formData.get("password") == formData.get("confirmPassword")) {
                let res=axios.post(`${url}/volunteers/volunteers`, formData, {
                    headers: { "Content-Type": "multipart/form-data" }
                });

                console.log("SUCCESS:", res);
                if( res.data.success)
                 alert(response.data.message);
                
            }
            else { alert("Passwords don't match!"); return; }
        } catch (err) {
            console.error(err);
            setError(
                err.response?.data?.message || "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    const buildVolunteerPayload = () => {
        const fd = new FormData();

        fd.append("role", form.role);
  fd.append("title", form.title);
  fd.append("firstName", form.firstName);
  fd.append("lastName", form.lastName);
  fd.append("email", form.email.toLowerCase());
  fd.append("phone", form.phone);
  fd.append("postalCode", form.postalCode);
  fd.append("country", form.country);
  fd.append("state", form.state);
  fd.append("city", form.city);
  fd.append("address", form.address);
  fd.append("skills", form.skills);
  fd.append("availability", form.availability);
  fd.append("workAreas", form.workAreas);
  fd.append("website", form.website);
  fd.append("facebook", form.facebook);
  fd.append("instagram", form.instagram);
  fd.append("linkedGroup", form.linkedGroup ? 1 : 0); // boolean → 0/1

  // Include passwords if needed
  fd.append("password", form.password);
  fd.append("confirmPassword", form.confirmPassword);

        if (files.avatar) {
            fd.append("avatar", files.avatar);
        }

        files.gallery.forEach((file) => {
            fd.append("gallery", file);
        });

        return fd;
    };


    return (
        <Box sx={{ width: "100%", p: 3 }}>
            {/* Header */}
            <Paper
                sx={{
                    p: 2,
                    mb: 3,
                    backgroundColor: "#f4f7f9",
                }}
                elevation={0}
            >
                <Typography fontWeight={600}>
                    Volunteer – Feeders & Rescuers Registration
                </Typography>
                <Typography color="text.secondary">
                    Register to be listed as a volunteer on our directory. We’ll review and
                    approve.
                </Typography>
            </Paper>

            {/* Row 1 */}
            <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2, mb: 2 }}>
                <FormControl sx={{ flexGrow: 1 }}>
                    <Typography mb={0.5}>Role</Typography>
                    <Select defaultValue="Feeder" size="small" name="role"
                        value={form.role}
                        onChange={handleChange}>
                        <MenuItem value="Feeder">Feeder</MenuItem>
                        <MenuItem value="Rescuer">Rescuer</MenuItem>
                    </Select>
                </FormControl>

                <FormControl sx={{ flexGrow: 1 }}>
                    <Typography mb={0.5}>Title</Typography>
                    <Select defaultValue="" size="small" name="title"
                        value={form.title}
                        onChange={handleChange}>
                        <MenuItem value="">Choose</MenuItem>
                        <MenuItem value="Mr">Mr</MenuItem>
                        <MenuItem value="Ms">Ms</MenuItem>
                    </Select>
                </FormControl>

                <Box flex={1} sx={{ flexGrow: 1 }} >
                    <Typography mb={0.5}>
                        First name <span style={{ color: "#d32f2f" }}>*</span>
                    </Typography>
                    <TextField size="small" name="firstName"
                        value={form.firstName}
                        onChange={handleChange} />
                </Box>

                <Box flex={1} sx={{ flexGrow: 1 }}>
                    <Typography mb={0.5}>
                        Last name <span style={{ color: "#d32f2f" }}>*</span>
                    </Typography>
                    <TextField size="small" name="lastName"
                        value={form.lastName}
                        onChange={handleChange} />
                </Box>
            </Box>

            {/* Row 2 */}
            <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2, mb: 2 }}>
                <Box flex={1}>
                    <Typography mb={0.5}>
                        Email <span style={{ color: "#d32f2f" }}>*</span>
                    </Typography>
                    <TextField fullWidth size="small" name="email"
                        value={form.email}
                        onChange={handleChange} />
                </Box>

                <Box flex={1}>
                    <Typography mb={0.5}>Phone</Typography>
                    <TextField fullWidth size="small" name="phone"
                        value={form.phone}
                        onChange={handleChange} />
                </Box>

                <Box flex={1}>
                    <Typography mb={0.5}>Postal Code</Typography>
                    <TextField fullWidth size="small" name="postalCode"
                        value={form.postalCode}
                        onChange={handleChange} />
                </Box>
            </Box>

            {/* Row 3 */}
            <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2, mb: 2 }}>
                <FormControl fullWidth>
                    <Typography mb={0.5}>
                        Country <span style={{ color: "#d32f2f" }}>*</span>
                    </Typography>
                    <Select defaultValue="" name="country"
                        value={form.country}
                        onChange={handleChange}>
                        <MenuItem value="">Select Country</MenuItem>
                         <MenuItem value="India">India</MenuItem>
                    </Select>
                </FormControl>

                <FormControl fullWidth>
                    <Typography mb={0.5}>
                        State <span style={{ color: "#d32f2f" }}>*</span>
                    </Typography>
                    <Select defaultValue="" name="state"
                        value={form.state}
                        onChange={handleChange}>
                        <MenuItem value="">Select State</MenuItem>
                         <MenuItem value="Maharashtra">Maharashtra</MenuItem>
                    </Select>
                </FormControl>

                <FormControl fullWidth>
                    <Typography mb={0.5}>
                        City <span style={{ color: "#d32f2f" }}>*</span>
                    </Typography>
                    <Select defaultValue="" name="city"
                        value={form.city}
                        onChange={handleChange}>
                        <MenuItem value="">Select City</MenuItem>
                         <MenuItem value="Ulhasnagar">Ulhasnagar</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            {/* Address */}
            <Typography mb={0.5}>Address</Typography>
            <TextField fullWidth multiline minRows={2} sx={{ mb: 3 }} name="address"
                value={form.address}
                onChange={handleChange} />

            {/* Skills */}
            <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2, mb: 2 }}>
                <Box flex={1}>
                    <Typography mb={0.5}>Skills & Experience</Typography>
                    <TextField fullWidth multiline minRows={2} name="skills"
                        value={form.skills}
                        onChange={handleChange} />
                </Box>

                <Box flex={1}>
                    <Typography mb={0.5}>Availability</Typography>
                    <TextField
                        fullWidth
                        placeholder="e.g. Weekdays, Weekends, Emergency"
                        name="availability"
                        value={form.availability}
                        onChange={handleChange}
                    />
                </Box>

                <Box flex={1}>
                    <Typography mb={0.5}>
                        Areas willing to work (cities / regions)
                    </Typography>
                    <TextField fullWidth name="workAreas"
                        value={form.workAreas}
                        onChange={handleChange} />
                </Box>
            </Box>

            {/* Social */}
            <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2, mb: 2 }}>
                <Box flex={1}>
                    <Typography mb={0.5}>Website</Typography>
                    <TextField fullWidth name="website"
                        value={form.website}
                        onChange={handleChange} />
                </Box>

                <Box flex={1}>
                    <Typography mb={0.5}>Facebook</Typography>
                    <TextField fullWidth name="facebook"
                        value={form.facebook}
                        onChange={handleChange} />
                </Box>

                <Box flex={1}>
                    <Typography mb={0.5}>Instagram</Typography>
                    <TextField fullWidth name="instagram"
                        value={form.instagram}
                        onChange={handleChange} />
                </Box>
            </Box>

            {/* Files */}
            <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2, mb: 2 }}>
                <Box flex={1}>
                    <Typography mb={0.5}>Avatar (optional)</Typography>
                    <Button variant="outlined" component="label">
                        Choose File
                        <input type="file" hidden onChange={handleAvatar} />
                    </Button>
                </Box>

                <Box flex={1}>
                    <Typography mb={0.5}>Gallery (optional)</Typography>
                    <Button variant="outlined" component="label">
                        Choose Files
                        <input type="file" hidden multiple onChange={handleGallery} />
                    </Button>
                </Box>
            </Box>

            <FormControlLabel
                control={
                    <Checkbox
                        checked={form.linkedGroup}
                        onChange={handleCheckbox}
                    />
                }
                label="Linked to any group / org?"
                sx={{ mb: 3 }}
            />
            {/* yaha tak kiya haiiii */}
            {/* Login */}
            <Typography fontWeight={600} mb={1}>
                Create login (optional now – used to sign in later)
            </Typography>

            <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2, mb: 3 }}>
                <Box flex={1}>
                    <Typography mb={0.5}>Password (optional)</Typography>
                    <TextField
                        fullWidth
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Enter a password to use later"
                    />
                </Box>

                <Box flex={1}>
                    <Typography mb={0.5}>Confirm Password</Typography>
                    <TextField fullWidth type="password" name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange} />
                </Box>
            </Box>

            {/* Captcha placeholder */}
            <Paper
                variant="outlined"
                sx={{
                    width: 280,
                    height: 80,
                    mb: 3,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Typography color="text.secondary">
                    I’m not a robot (reCAPTCHA)
                </Typography>
            </Paper>

            {/* Submit */}
            {error && (
                <Typography color="error" sx={{ mt: 2 }}>
                    {error}
                </Typography>
            )}

            <Button
                variant="contained"
                sx={{
                    borderRadius: "20px",
                    textTransform: "none",
                    px: 3,
                }}
                disabled={loading}
                onClick={handleSubmit}
            >
                {loading ? "Submitting..." : "Submit Registration"}
            </Button>
        </Box>
    );
}
