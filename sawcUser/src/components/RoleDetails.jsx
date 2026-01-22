import React from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, Button, Stack, Divider } from "@mui/material";
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import EditIcon from '@mui/icons-material/Edit'

export const rolesData = [
  {
    roleCode: "cbo",
    roleTitle: "Community Building Officer (CBO)",
    roleTag: "Volunteer / Community Building Officer (CBO)",
    roleDescription:
      "Local SAWC representative — build city networks, onboard NGOs & feeders, and coordinate local rescue activity.",
    responsibilities: [
      "Onboard feeders, rescuers, NGOs & shelters",
      "Verify listings and maintain data",
      "Create city WhatsApp groups & micro-communities",
      "Be SAWC's official contact in your city",
      "Report monthly activities to CCBO",
    ],
    whoShouldApply:
      "Feeders, rescuers, activists, NGO volunteers, community leaders.",
  },
  {
    roleCode: "ngoOutreach",
    roleTitle: "NGO Outreach Volunteer",
    roleTag: "Volunteer / NGO Outreach Volunteer",
    roleDescription:
      "Reach out to local organisations, explain SAWC, and assist NGOs to register and get verified.",
    responsibilities: [
      "Contact NGOs via email/phone",
      "Guide organisations through registration",
      "Support onboarding and documentation",
      "Follow-up with NGOs for verification",
    ],
    whoShouldApply: "Good communicators, public relations volunteers.",
  },
  {
    roleCode: "onlineVerification",
    roleTitle: "Online Verification Volunteer",
    roleTag: "Volunteer / Online Verification Volunteer",
    roleDescription:
      "Verify new profiles (individuals + NGOs) to ensure accuracy and trust.",
    responsibilities: [
      "Phone / WhatsApp verification",
      "Check social links and photos",
      "Flag duplicates and incorrect entries",
      "Update status in SAWC management sheet",
    ],
    whoShouldApply: "Students, remote volunteers, organised workers.",
  },
  {
    roleCode: "awarenessSocial",
    roleTitle: "Awareness & Social Media Volunteer",
    roleTag: "Volunteer / Awareness & Social Media Volunteer",
    roleDescription:
      "Create and share content to increase SAWC visibility.",
    responsibilities: [
      "Design content and captions",
      "Share posts and reels city-wise",
      "Engage with local groups and followers",
    ],
    whoShouldApply:
      "Social media active users, creators and storytellers.",
  },
  {
    roleCode: "cityData",
    roleTitle: "City Data Support Volunteer",
    roleTag: "Volunteer / City Data Support Volunteer",
    roleDescription:
      "Collect and maintain city-level contact lists to populate SAWC’s directory.",
    responsibilities: [
      "Research local contacts",
      "Create spreadsheets of NGOs/volunteers",
      "Send verified lists to SAWC",
    ],
    whoShouldApply: "Organised researchers and local volunteers.",
  },
  {
    roleCode: "helpDesk",
    roleTitle: "Help Desk / Support Volunteer",
    roleTag: "Volunteer / Help Desk / Support Volunteer",
    roleDescription:
      "Answer public queries and guide new volunteers via email or WhatsApp.",
    responsibilities: [
      "Respond to incoming help requests",
      "Guide people to the correct profiles",
      "Coordinate with local CBOs",
    ],
    whoShouldApply: "Patient communicators and support-minded volunteers.",
  },
  {
    roleCode: "technicalCreative",
    roleTitle: "Technical / Creative Volunteer",
    roleTag: "Volunteer / Technical / Creative Volunteer",
    roleDescription:
      "Support SAWC with writing, design, minor web tasks, SEO, or creative assets.",
    responsibilities: [
      "Content writing & editing",
      "Graphics & poster design",
      "Basic website support & testing",
    ],
    whoShouldApply:
      "Designers, writers, developers and SEO hobbyists.",
  },
  {
    roleCode: "rescueCoordination",
    roleTitle: "Rescue Coordination Volunteer",
    roleTag: "Volunteer / Rescue Coordination Volunteer",
    roleDescription:
      "Act as the first responder guide — direct people to nearest help and coordinate urgent cases.",
    responsibilities: [
      "Quickly route rescue requests to local teams",
      "Provide links and contacts to the public",
      "Follow up until help arrives",
    ],
    whoShouldApply:
      "People with quick judgement, calm communication and local knowledge.",
  },
];

function RoleDetails() {
  const { roleName } = useParams();
  const role = rolesData.find((elem)=>elem.roleCode===roleName);

//   if (!role) {
//     return <Typography variant="h5">Role not found</Typography>;
//   }

  return (
    <Box sx={{my:5, maxWidth: "80%", mx: "auto", p: 3, bgcolor: "#fff", borderRadius: 2, boxShadow: 2 }}>
      {/* Role type */}
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        {role.roleTag} ({roleName.toUpperCase()})
      </Typography>

      {/* Role title */}
      <Typography variant="h4"  gutterBottom>
        {role.roleTitle}
      </Typography>

      {/* Subtitle */}
      <Typography variant="body1" color="text.secondary" gutterBottom sx={{marginBottom:"2rem"}} >
        {role.roleDescription}
      </Typography>

     

      {/* Responsibilities */}
      <Typography variant="h6"  >
        Responsibilities
      </Typography>
      <ul>
        {role.responsibilities.map((item, idx) => (
          <li key={idx}>
            <Typography variant="body2" color="text.secondary">{item}</Typography>
          </li>
        ))}
      </ul>

      {/* Who should apply */}
      <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
        Who should apply
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        {role.whoShouldApply}
      </Typography>

      {/* Buttons */}
      <Stack direction="row" spacing={2} mt={3}>
        <Button href="https://docs.google.com/forms/d/e/1FAIpQLScNHFn9LTjmMmHqtt4P3IfwAS8Ijg68d0I9RzpWHCpTHRFLHw/viewform" target="_blank" variant="contained" startIcon={<EditIcon />} sx={{backgroundColor:"#6a2bc5",color:"white",":hover":{backgroundColor:"white",color:"#6a2bc5"}}}>
          Apply for this role
        </Button>
        <Button href="mailto:info@sawc.in" variant="outlined" startIcon={<MailOutlineIcon />} color="#6a2bc5">
          Contact Us
        </Button>
      </Stack>
    </Box>
  );
}

export default RoleDetails;