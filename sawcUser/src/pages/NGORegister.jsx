import React from "react";
import { useState } from "react";
import axios from "axios";
import {
    Box,
    Grid,
    Typography,
    TextField,
    MenuItem,
    Divider,
    Checkbox,
    FormControlLabel,
    FormGroup,
    Button, Radio,
    RadioGroup,
} from "@mui/material";

export default function NgoRegistration() {
    const url=import.meta.env.VITE_API_URL;
    console.log(url);
    const categories = [
        "Rescue",
        "Shelter",
        "Adoption",
        "Medical Care",
        "Awareness & Education",
        "Feeding",
        "Emergency Response",
        "Other",
    ];
    const activites = [
        "Shelter",
        "Pet Adoption",
        "Animal Ambulance",
        "Animal Control Agency",
        "Sanctuary",
        "No-kill Shelter",
        "Newsletter",
        "Humane Education",
        "Animal Law Service",
        "Wildlife Rehabilitation",
        "Foster Homes",
        "Spay / Neuter Program",
        "Law Enforcement",
        "Disaster Relief",
    ];
    const [form, setForm] = useState({
        title: "Mr",
        firstName: "x",
        lastName: "x",
        position: "x",
        email: "x@gmail.com",
        ngoName: "x",
        ngoEmail: "x@gmail.com",
        phone: "1234567890",
        country: "India",
        state: "Maharashtra",
        city: "Ulhasnagar",
        postalAddress: "",
        street: "",
        address: "apt",
        zip: "",
        website: "",
        activityDetails: "",
        geographicArea: "",
        memberCount: "",
        staffCount: "",
        facebook: "",
        twitter: "",
        youtube: "",
        myspace: "",
        flickr: "",
        instagram: "",
        comments: "",
        linkedToWan: false,
        affiliateToWan: false,
        recieveNewsletter: "no",
        password: "a",
        confirmPassword: "a",
        categories: new Array(8).fill(false),
        activities: new Array(14).fill(false),
    });
    const [files, setFiles] = useState({
        logo: null,
        banner: null,
        images: [],
    });
    const handleLogo = (e) => {
        setFiles((prev) => ({ ...prev, logo: e.target.files[0] }));
    };
    const handleBanner = (e) => {
        setFiles((prev) => ({ ...prev, banner: e.target.files[0] }));
    };
    const handleImages = (e) => {
        setFiles((prev) => ({ ...prev, images: [...e.target.files] }));
    };
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };
    const handleCheckboxChange = (e) => {
        const { name, checked } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: checked,
        }));
    };

    const handleCategoryChange = (index) => {
        const updated = [...form.categories];
        updated[index] = !updated[index];
        setForm((prev) => ({ ...prev, categories: updated }));
    };

    const handleActivityChange = (index) => {
        const updated = [...form.activities];
        updated[index] = !updated[index];
        setForm((prev) => ({ ...prev, activities: updated }));
    };
   const buildPayload = () => {
  const selectedCategories = categories.filter(
    (_, i) => form.categories[i]
  );

  const selectedActivities = activites.filter(
    (_, i) => form.activities[i]
  );

  return {
    title: form.title,
    firstName: form.firstName,
    lastName: form.lastName,
    position: form.position,
    email: form.email.toLowerCase(),
    ngoName: form.ngoName,
    ngoEmail: form.ngoEmail.toLowerCase(),
    phone: form.phone,
    country: form.country,
    state: form.state,
    city: form.city,
    postalAddress: form.postalAddress,
    street: form.street,
    address: form.address,
    zip: form.zip || null,
    website: form.website,
    activityDetails: form.activityDetails,
    geographicArea: form.geographicArea,
    memberCount: Number(form.memberCount) || 0,
    staffCount: Number(form.staffCount) || 0,
    facebook: form.facebook,
    twitter: form.twitter,
    youtube: form.youtube,
    myspace: form.myspace,
    flickr: form.flickr,
    instagram: form.instagram,
    comments: form.comments,
    password: form.password,
    linkedToWan: form.linkedToWan ? 1 : 0,
    affiliateToWan: form.affiliateToWan ? 1 : 0,
    recieveNewsletter: form.recieveNewsletter === "yes" ? 1 : 0,
    categories: JSON.stringify(selectedCategories),
    activities: JSON.stringify(selectedActivities),
  };
};
const buildFormData = () => {
  const payload = buildPayload();
  const fd = new FormData();
console.log(fd)
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      fd.append(key, value);
    }
  });

  if (files.logo) {
    fd.append("logo", files.logo);
  }

  if (files.banner) {
    fd.append("banner", files.banner);
  }

  if (files.images.length > 0) {
    files.images.forEach((img) => {
      fd.append("images", img);
    });
  }

  return fd;
};
 const handleSubmit = async() => {
  if (form.password !== form.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  const formData = buildFormData();
console.log(formData);
  // Debug (VERY IMPORTANT while developing)
  console.log("FORM DATA ↓↓↓");
  for (let pair of formData.entries()) {
    console.log(pair[0], pair[1]);
  }
 try {
    // ✅ Await the promise
    const response = await axios.post(`${url}/ngos/ngos`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    // Now response is the actual object
    if (response.data.success) {
      alert(response.data.message); // NGO created successfully
    } else {
      alert("Registration failed: " + response.data.message);
    }
  } catch (error) {
    console.error(error);
    alert("Something went wrong with the request.");
  }
};


    return (
        <Box sx={{ backgroundColor: "#f7f9fc", py: 6 }}>
            {/* Header */}
            <Box sx={{ textAlign: "center", mb: 4 }}>
                <Typography variant="h5" fontWeight={600}>
                    Register Your Animal Care NGO
                </Typography>
                <Typography color="text.secondary">
                    Join the Selfless Animal Welfare Community (SAWC) and help people find you.
                </Typography>
            </Box>

            {/* Form Container */}
            <Box
                sx={{
                    maxWidth: "90%",
                    mx: "auto",
                    backgroundColor: "#fff",
                    p: 4,
                    borderRadius: 2,
                }}
            >
                {/* NGO Registration Request */}
                <Typography variant="h5" fontWeight={600} mb={2}>
                    NGO Registration Request
                </Typography>

                <Typography variant="h6" fontWeight={500} mb={1} >
                    Your Information
                </Typography>

                <Grid container spacing={1} sx={{ display: "flex", flexDirection: { xs: "column", md: "row" } }}>

                    <Grid item xs={12} sm={3} sx={{ width: { xs: "100%", md: "24%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Title
                        </Typography>
                        <TextField select fullWidth size="small" name="title"
                            value={form.title}
                            onChange={handleChange}>
                            <MenuItem value="">Make your choice</MenuItem>
                            <MenuItem value="Mr">Mr</MenuItem>
                            <MenuItem value="Ms">Ms</MenuItem>
                        </TextField>
                    </Grid>
                    <Grid item xs={12} sm={3} sx={{ width: { xs: "100%", md: "24%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            First Name *
                        </Typography>
                        <TextField fullWidth name="firstName"
                            value={form.firstName}
                            onChange={handleChange} size="small" />
                    </Grid>
                    <Grid item xs={12} sm={3} sx={{ width: { xs: "100%", md: "24%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Last Name *
                        </Typography>
                        <TextField fullWidth size="small" name="lastName"
                            value={form.lastName}
                            onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={3} sx={{ width: { xs: "100%", md: "24%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Position / Affiliation *
                        </Typography>
                        <TextField fullWidth size="small" name="position"
                            value={form.position}
                            onChange={handleChange} />
                    </Grid>

                    <Grid item xs={12} sx={{ width: { xs: "100%", md: "40%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Your Email *
                        </Typography>
                        <TextField fullWidth size="small" name="email"
                            value={form.email}
                            onChange={handleChange} />
                    </Grid>
                </Grid>

                <Divider sx={{ my: 2 }} />

                {/* Society / NGO Information */}
                <Typography fontWeight={500} mb={2} variant="h6">
                    Society / NGO Information
                </Typography>

                <Grid container spacing={2} sx={{ display: "flex", flexWrap: "wrap" }}>
                    <Grid item xs={12} sm={6} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Society / NGO Name *
                        </Typography>
                        <TextField fullWidth name="ngoName"
                            value={form.ngoName}
                            onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={3} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            NGO Email (login) *
                        </Typography>
                        <TextField fullWidth size="small" name="ngoEmail"
                            value={form.ngoEmail}
                            onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={3} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Phone *
                        </Typography>
                        <TextField fullWidth size="small" name="phone"
                            value={form.phone}
                            onChange={handleChange} />
                    </Grid>

                    <Grid item xs={12} sm={4} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500, }} >
                            Country *
                        </Typography>
                        <TextField select fullWidth size="small" name="country"
                            value={form.country}
                            onChange={handleChange}>
                            <MenuItem value="">Select Country</MenuItem> <MenuItem value="India">India</MenuItem>
                        </TextField>
                    </Grid>
                    <Grid item xs={12} sm={4} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500, }}>
                            State *
                        </Typography>
                        <TextField select fullWidth size="small" name="state"
                            value={form.state}
                            onChange={handleChange} > <MenuItem value="Maharashtra">Maharashtra</MenuItem></TextField> 
                    </Grid>
                    <Grid item xs={12} sm={4} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500, }}>
                            City *
                        </Typography>
                        <TextField select fullWidth size="small" name="city"
                            value={form.city}
                            onChange={handleChange} > <MenuItem value="Ulhasnagar">Ulhasnagar</MenuItem></TextField>
                    </Grid>

                    <Grid item xs={12} sm={6} sx={{ width: { xs: "100%", md: "49%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Postal Address
                        </Typography>
                        <TextField multiline rows={2} fullWidth size="small" name="postalAddress"
                            value={form.postalAddress}
                            onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={6} sx={{ width: { xs: "100%", md: "49%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Street Name + Number
                        </Typography>
                        <TextField fullWidth size="small" name="street"
                            value={form.street}
                            onChange={handleChange} />
                    </Grid>

                    <Grid item xs={12} sm={6} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Address *
                        </Typography>
                        <TextField multiline fullWidth size="small" name="address"
                            value={form.address}
                            onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={3} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Zip / Postal Code
                        </Typography>
                        <TextField fullWidth size="small" name="zip"
                            value={form.zip}
                            onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={3} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Website
                        </Typography>
                        <TextField fullWidth size="small" name="website"
                            value={form.website}
                            onChange={handleChange} />
                    </Grid>
                </Grid>

                <Divider sx={{ my: 2 }} />

                {/* Categories & Activities */}
                <Typography fontWeight={500} mb={1} variant="h6">
                    Categories & Activities
                </Typography>

                <FormGroup row>
                    {categories.map((item, index) => (
                        <FormControlLabel key={item} control={
                            <Checkbox
                                checked={form.categories[index]}
                                onChange={() => handleCategoryChange(index)}
                            />
                        } label={item} />
                    ))
                    }
                </FormGroup>

                <Typography fontWeight={500} mt={3} mb={1} variant="h6">
                    Activities / Facilities
                </Typography>

                <FormGroup row>
                    {activites.map((item, index) => (
                        <FormControlLabel key={item} control={
                            <Checkbox
                                checked={form.activities[index]}
                                onChange={() => handleActivityChange(index)}
                            />
                        } label={item} />
                    ))}
                </FormGroup>
                <Typography sx={{ mb: 1, fontWeight: 500 }}>
                    Activity Details (what your NGO does)
                </Typography>
                <TextField
                    multiline
                    rows={3}
                    fullWidth
                    size="small"
                    sx={{ mt: 2 }}
                    name="activityDetails"
                    value={form.activityDetails}
                    onChange={handleChange}
                />

                <Grid container spacing={2} mt={1} >
                    <Grid item xs={12} sm={4} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Geographic Work Area
                        </Typography>
                        <TextField fullWidth size="small" name="geographicArea"
                            value={form.geographicArea}
                            onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={4} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Number of Members
                        </Typography>
                        <TextField fullWidth size="small" type="number" name="memberCount"
                            value={form.memberCount}
                            onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={4} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Number of Staff
                        </Typography>
                        <TextField fullWidth size="small" type="number" name="staffCount"
                            value={form.staffCount}
                            onChange={handleChange} />
                    </Grid>
                </Grid>
                <FormControlLabel
                    control={
                        <Checkbox
                            name="linkedToWan"
                            checked={form.linkedToWan}
                            onChange={handleCheckboxChange}
                        />
                    }
                    label="We have linked to WAN"
                // sx={{ mb: 3 }}
                />
                <FormControlLabel
                    control={
                        <Checkbox
                            name="affiliateToWan"
                            checked={form.affiliateToWan}
                            onChange={handleCheckboxChange}
                        />
                    }
                    label="Affiliate with WAN"
                // sx={{ mb: 3 }}
                />
                <Divider sx={{ my: 2 }} />

                {/* Social Media */}
                <Typography fontWeight={500} mb={2} variant="h6">
                    Social Media & Other Web Presence
                </Typography>

                <Grid container spacing={2}>
                    {["Facebook", "Twitter", "YouTube", "MySpace", "Flickr", "Instagram"].map(
                        (item) => (
                            <Grid item xs={12} sm={4} key={item} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                                <Typography sx={{ mb: 1, fontWeight: 500 }}>
                                    {item}
                                </Typography>
                                <TextField fullWidth label={item} size="small" name={item.toLowerCase()}
                                    value={form[item.toLowerCase()]}
                                    onChange={handleChange} />
                            </Grid>
                        )
                    )}
                </Grid>
                <Grid>
                    <Typography sx={{ mb: 1, mt: 2, fontWeight: 500 }}>
                        Comments
                    </Typography>
                    <TextField
                        multiline
                        rows={2}
                        fullWidth
                        name="comments"
                        value={form.comments}
                        onChange={handleChange}

                    />
                </Grid>
                <Divider sx={{ my: 2 }} />
                <Typography fontWeight={500} variant="h6">
                    Subscribe to Newsletter
                </Typography>
                <RadioGroup
                    row
                    name="recieveNewsletter"
                    value={form.recieveNewsletter}
                    onChange={handleChange}
                >
                    <FormControlLabel
                        value="yes"
                        control={<Radio sx={{

                            "&.Mui-checked": {
                                color: "#1976d2",
                            },
                        }} />}
                        label="Yes"
                    />
                    <FormControlLabel
                        value="no"
                        control={<Radio sx={{

                            "&.Mui-checked": {
                                color: "#1976d2",
                            },
                        }} />}
                        label="No"
                    />
                </RadioGroup>

                <Divider sx={{ my: 2 }} />

                {/* Login */}
                <Typography variant="h6" fontWeight={500} mb={1}>
                    Create Your Login
                </Typography>

                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Password *
                        </Typography>
                        <TextField fullWidth size="small" type="password" name="password"
                            value={form.password}
                            onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={6} sx={{ width: { xs: "100%", md: "32.2%" } }}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Verify Password *
                        </Typography>
                        <TextField fullWidth size="small" type="password" name="confirmPassword"
                            value={form.confirmPassword}
                            onChange={handleChange} />
                    </Grid>
                </Grid>

                <Divider sx={{ my: 2 }} />

                {/* Images */}
                <Typography variant="h6" fontWeight={500} mb={2}>
                    Images (Optional)
                </Typography>

                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Choose Logo
                        </Typography>
                        <Button variant="outlined" fullWidth component="label" sx={{ color: "black", border: "1px solid gray" }}>

                            <input type="file" hidden onChange={handleLogo} />

                        </Button>
                        <Typography sx={{ my: 1, color: "gray", fontSize: "0.9rem", wordBreak: "break-word" }}>
                            Square image works best (e.g., 400x400, max 3MB).
                        </Typography>

                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Choose Banner
                        </Typography>
                        <Button variant="outlined" fullWidth component="label" sx={{ color: "black", border: "1px solid gray" }}>

                            <input type="file" hidden onChange={handleBanner} />
                        </Button>
                        <Typography sx={{ my: 1, color: "gray", fontSize: "0.9rem", wordBreak: "break-word" }}>
                            Wide image works best (e.g., 1200x400, max 3MB).
                        </Typography>
                    </Grid>
                    <Grid  >
                        <Typography sx={{ mb: 1, fontWeight: 500 }}>
                            Choose Images
                        </Typography>
                        <Button variant="outlined" fullWidth component="label" sx={{ color: "black", border: "1px solid gray" }}>

                            <input type="file" multiple hidden onChange={handleImages} />
                        </Button>
                        <Typography sx={{ my: 1, color: "gray", fontSize: "0.9rem", wordBreak: "break-word" }}>
                            You can upload photos of your shelter, activities, animals, etc. (each max 3MB).
                        </Typography>
                    </Grid>
                </Grid>
                <Typography sx={{ my: 1, color: "gray", fontSize: "0.9rem" }}>
                    Your request will be reviewed by our team. Once approved, your NGO will be visible in the IAC Network directory.
                </Typography>


                {/* Captcha Placeholder */}
                <Box sx={{ mb: 3 }}>
                    <Box
                        sx={{
                            border: "1px solid #ccc",
                            p: 2,
                            display: "inline-block",
                            borderRadius: 1,
                        }}
                    >
                        <Checkbox></Checkbox>
                        I'm not a robot
                    </Box>
                </Box>

                {/* Submit */}
                <Button
                    variant="contained"
                    sx={{
                        backgroundColor: "#0a8f4d", borderRadius: "24px",
                        ":hover": {
                            color: "white"
                        }
                    }}
                    size="large"
                    onClick={handleSubmit}

                >
                    Submit Registration Request
                </Button>
            </Box>
        </Box>
    );
}
