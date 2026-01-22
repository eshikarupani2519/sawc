import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Container,
    Grid,
    Stack,
    Typography,
} from "@mui/material";
import MapIcon from "@mui/icons-material/Map";
import VisibilityIcon from '@mui/icons-material/Visibility';
import GroupsIcon from '@mui/icons-material/Groups';
import CreateIcon from '@mui/icons-material/Create';
import HandshakeIcon from '@mui/icons-material/Handshake';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CampaignIcon from '@mui/icons-material/Campaign';
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import { Link } from "react-router-dom";

const roles = [
    {
        roleCode: "cbo",
        title: "Community Building Officer (CBO)",
        icon: <MapIcon />,
        desc:
            "Local SAWC representative – build your city network, onboard NGOs & feeders, and coordinate local rescue activity.",
        who: "Feeders, rescuers, activists, community leaders.",
        apply: "Apply (CBO)",

    },
    {
        roleCode: "ngoOutreach",
        title: "NGO Outreach Volunteer",
        icon: <HandshakeIcon />,
        desc:
            "Reach out to local organisations, explain SAWC, and assist NGOs to register and get verified.",
        who: "Good communicators, public relations volunteers.",
        apply: "Apply (NGO Outreach)",

    },
    {
        roleCode: "onlineVerification",
        title: "Online Verification Volunteer",
        icon: <CheckCircleIcon />,
        desc:
            "Ensure profiles are accurate and trustworthy by verifying contact details and proof submitted.",
        who: "Students, remote volunteers, organised workers.",
        apply: "Apply (Verification)",

    },
    {
        roleCode: "awarenessSocial",
        title: "Awareness & Social Media Volunteer",
        icon: <CampaignIcon />,
        desc:
            "Create and share content to increase SAWC visibility — reels, posts, stories, and community messages.",
        who: "Social media active users, creators, storytellers.",
        apply: "Apply (Social)",

    },
    {
        roleCode: "cityData",
        title: "City Data Support Volunteer",
        icon: <StorageOutlinedIcon />,
        desc:
            "Collect and maintain city-level contact lists for feeders, rescuers, vets, and shelters.",
        who: "Organised researchers and local volunteers.",
        apply: "Apply (Data)",

    },
    {
        roleCode: "helpDesk",
        title: "Help Desk / Support Volunteer",
        icon: <SupportAgentOutlinedIcon />,
        desc:
            "Answer public queries, guide new volunteers, and provide first-step support via email or WhatsApp.",
        who: "Patient communicators and support-minded volunteers.",
        apply: "Apply (Help Desk)",

    },
    {
        roleCode: "technicalCreative",
        title: "Technical / Creative Volunteer",
        icon: <CodeOutlinedIcon />,
        desc:
            "Support SAWC with writing, design, or minor web tasks, SEO, and campaign creatives.",
        who: "Designers, writers, developers, SEO hobbyists.",
        apply: "Apply (Tech)",

    },
    {
        roleCode: "rescueCoordination",
        title: "Rescue Coordination Volunteer",
        icon: <VolunteerActivismIcon />,
        desc:
            "Act as the first responder — direct people to the nearest help and coordinate urgent rescues.",
        who: "Quick judgment, calm communication, local knowledge.",
        apply: "Apply (Rescue)",

    },
];

export default function Career() {
    return (
        <Box sx={{ backgroundColor: "#f7f8fa", py: 6,px:0.7 }}>
            <Container>
                <Stack spacing={1} sx={{ mb: 4 }}>
                    <Typography sx={{ fontWeight: 400 }}>
                        Volunteer Openings – SAWC
                    </Typography>
                    <Typography component="h1" sx={{ fontSize: "2.3rem", fontWeight: 650,lineHeight:"2.6rem" }}>
                        Selfless Animal Welfare Community
                    </Typography>
                    <Typography sx={{ color: "text.secondary" }}>
                        Join us to build a nationwide rescue network. Choose a role and
                        apply via the form linked for each role.
                    </Typography>
                </Stack>

                <Grid spacing={3} sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-around" }}>
                    {roles.map((role, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index} sx={{ width: {  md: "30%" }, marginBottom: "20px" }}>
                            <Card
                                sx={{
                                    height: "100%",
                                    borderRadius: 3,
                                    boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                                }}
                            >
                                <CardContent >
                                    <Stack spacing={2}
                                    // sx={{width:{xs:"80%",md:"33%"}}}
                                    >
                                        <Stack direction="row" spacing={1} alignItems="center" >
                                            <Chip
                                                icon={role.icon}
                                                label={role.title}
                                                sx={{
                                                    backgroundColor: "white",
                                                    
                                                    fontWeight: 500,
                                                    fontSize:"1.1rem" ,
                                                    width: "100%",
                                                    '& .MuiChip-label': {
                                                        whiteSpace: 'normal',
                                                        display: 'block',
                                                        textAlign: 'left',
                                                        lineHeight: 1.2,
                                                    },
                                                    height: "fit-content",
                                                    "& .MuiChip-icon": {
                                                        color: "#6a2bc5",
                                                    },
                                                }}
                                            />
                                        </Stack>

                                        <Typography sx={{ color: "text.secondary",fontSize:"0.9rem" }}>
                                            {role.desc}
                                        </Typography>

                                        <Typography sx={{fontSize:"0.9rem",color:"gray" }}>
                                            <Box component="span" sx={{ fontWeight: 600,fontSize:"0.9rem"  }}>
                                                Who should apply:
                                            </Box>{" "}
                                            {role.who}
                                        </Typography>

                                        <Grid spacing={1} sx={{ display: "flex"}}>
                                            <Button
                                                variant="contained"
                                                sx={{
                                                    backgroundColor: "#6a2bc5",
                                                    borderRadius: 999,
                                                    color: "white",
                                                    textTransform: "none",
                                                    marginRight: "5px", marginBottom: "5px",
                                                    textAlign:"center",padding:{xs:"0.4rem"}
                                                }}
                                                href="https://docs.google.com/forms/d/e/1FAIpQLScNHFn9LTjmMmHqtt4P3IfwAS8Ijg68d0I9RzpWHCpTHRFLHw/viewform"
                                                target="_blank"
                                            >
                                                <CreateIcon />{role.apply}
                                            </Button>
                                            <Button
                                                component={Link}
                                                variant="outlined"
                                                sx={{
                                                    borderRadius: 999,
                                                    textTransform: "none",
                                                    color: "#6a2bc5",
                                                    border: "2px solid #6a2bc5",
                                                    textAlign:"center",padding:{xs:"0.4rem"}
                                                }}
                                                to={`/role-details/${role.roleCode}`}
                                            >
                                                <VisibilityIcon />View Details
                                            </Button>
                                        </Grid>
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{
                        mt: 5,
                        p: 3,
                        borderRadius: 3,
                        backgroundColor: "#ffffff",
                    }}
                >
                     <Typography sx={{ color: "text.secondary",fontWeight:"700",fontSize:"0.9rem" }}>
                        Want to join? 
                    </Typography>
                    <Typography sx={{ color: "text.secondary",fontSize:"0.8rem" }}>
                       Apply via the form for the role you prefer. We’ll assign
                        tasks based on skills and availability.
                    </Typography>

                    <Stack direction="row" spacing={1}>
                        <Button
                            href="https://docs.google.com/forms/d/e/1FAIpQLScNHFn9LTjmMmHqtt4P3IfwAS8Ijg68d0I9RzpWHCpTHRFLHw/viewform"
                            target="_blank"
                            variant="contained"
                            sx={{
                                backgroundColor: "#6a2bc5",
                                borderRadius: 999,
                                textTransform: "none",
                                color: "white",
                                textAlign:"center"

                            }}
                        ><CreateIcon />
                            General Apply
                        </Button>
                        <Button
                            variant="outlined"
                            sx={{ borderRadius: 999, textTransform: "none",color:"#6a2bc5",border:"2px solid #6a2bc5",textAlign:"center" }}
                            href="/ngo_register" target="_blank"
                        ><GroupsIcon sx={{marginRight:"5px"}}/>
                            NGO Register
                        </Button>
                    </Stack>
                </Stack>
            </Container>
        </Box>
    );
}
