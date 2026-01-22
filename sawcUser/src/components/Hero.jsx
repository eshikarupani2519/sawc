// import React from "react";
// import { Box, Typography, Button, Chip, Stack, Paper } from "@mui/material";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination, Navigation } from "swiper/modules";
// import "swiper/css"; import "swiper/css/pagination";
// import "swiper/css/navigation"; import "../App.css"
// function Slide({ tag, title, subtitle, pills, ctaPrimary, ctaSecondary, cardTitle, cardDesc }) {
//   return (
//     <Box sx={{ display: "flex", gap: 4, px: 3, py: 4, flexDirection: { xs: "column", md: "row" }, }} > {/* LEFT SIDE */}
//       <Box sx={{ flex: 1 }}>
//         <Typography variant="overline" sx={{ fontSize: "14px", color: "text.secondary" }}>
//           {tag}
//         </Typography>
//         <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
//           {title}
//         </Typography>
//         <Typography variant="body1" sx={{ mb: 3, maxWidth: 500 }}>
//           {subtitle}
//         </Typography>
//         {/* CTAs */}
//         <Stack direction="row" spacing={2} sx={{ mb: 2, flexWrap: "wrap" }}>
//           <Button variant="contained" size="large" className="hero-cta-primary" href={ctaPrimary.link} >
//             {ctaPrimary.label}
//           </Button>
//           <Button variant="outlined" size="large" className="hero-cta-secondary" href={ctaSecondary.link} >
//             {ctaSecondary.label}
//           </Button>
//         </Stack> {/* META TAGS */}
//         <Stack direction="row" gap={2} sx={{ flexWrap: "wrap", mt: 1 }}>
//           <Typography variant="body2">
//             🚨 Report emergencies instantly
//           </Typography>
//           <Typography variant="body2">
//             📍 City-wise helpers
//           </Typography>
//           <Typography variant="body2">💙 Made for the public
//           </Typography>
//         </Stack>
//       </Box>
//       {/* RIGHT SIDE CARD */}
//       <Paper elevation={3} sx={{ p: 3, width: { xs: "100%", md: "350px" }, borderRadius: 3, background: "#ffffff", }} >
//         <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", mb: 2 }}>
//           {pills.map((p) => (
//             <div key={p} className="hero-pill">
//               {p}
//             </div>
//           ))}
//         </Stack>
//         <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
//           {cardTitle}
//         </Typography>
//         <Typography variant="body2" sx={{ color: "text.secondary" }}>
//           {cardDesc}
//         </Typography>
//       </Paper>
//     </Box>
//   );
// }
// export default function Hero() {
//   const slides = [
//     { tag: <div style={{ backgroundColor: "#d7d7d7ff", my: 1, mx: 1, px: 2, width: "max-content", borderRadius: "20px" }}>
//       For Everyone</div>, title: <div style={{ fontSize: "2.3rem" }}>Help Animals Faster — <span style={{ color: "#1976d2" }}>No Confusion</span>.</div>, subtitle: "Injured animal? Cruelty? Emergency? Find nearby feeders, rescuers & NGOs instantly. One platform made for the public to get help fast.", pills: ["Rescue", "Cruelty", "Medical", "Feeding"], ctaPrimary: { label: "Post a Help Request", link: "/help" }, ctaSecondary: { label: "Find Helpers Near You", link: "/help-request" }, cardTitle: "Find the right help instantly", cardDesc: "Search your city and connect directly with trusted animal lovers and NGOs." }, { tag: <div style={{ backgroundColor: "#d7d7d7ff", my: 1, mx: 1, px: 2, width: "max-content", borderRadius: "20px" }}>Individuals</div>, title: <div style={{ fontSize: "2.3rem" }}>Join a network that <span style={{ color: "#1976d2" }}>animals can rely on</span>.</div>, subtitle: "Make a verified public profile as Feeder, Rescuer or Activist. Let people find you when animals need food or medical help.", pills: ["Feeders", "Rescuers", "Activists"], ctaPrimary: { label: "Join as Individual", link: "/volunteer_register" }, ctaSecondary: { label: "View nearby cases", link: "/help-request" }, cardTitle: "Your public rescue profile", cardDesc: "Show your availability, areas, and services clearly to the public." }, { tag: <div style={{ backgroundColor: "#d7d7d7ff", my: 1, mx: 1, px: 2, width: "max-content", borderRadius: "20px" }}>NGOs & Shelters</div>, title: <div style={{ fontSize: "2.3rem" }}>Get discovered <span style={{ color: "#1976d2" }}>faster in your city</span></div>, subtitle: "List your NGO or shelter. Add emergency numbers, coverage areas, and build credibility with ratings & resolved cases.", pills: ["NGOs", "Shelters"], ctaPrimary: { label: "List Your NGO", link: "/ngo_register" }, ctaSecondary: { label: "Handle Help Requests", link: "/help-request" }, cardTitle: "Be visible when needed", cardDesc: "People nearby can reach your team instantly in emergencies." }]; return (<Box sx={{ py: 6, my: 2, backgroundColor: "#f2f0f0ff" }}> <Box sx={{ mx: "auto", width: "90%" }}> <Swiper className="mySwiper" modules={[Autoplay, Pagination, Navigation]} autoplay={{ delay: 5000 }} pagination={{ clickable: true }} navigation spaceBetween={30} > {slides.map((s, i) => (<SwiperSlide key={i}> <Slide {...s} /> </SwiperSlide>))} </Swiper> </Box> </Box>);
// }

// HeroWithSearch.jsx
import React from "react";
import { Box, Typography, Button, Stack, Paper } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "../App.css";

function Slide({
  tag,
  title,
  subtitle,
  pills,
  ctaPrimary,
  ctaSecondary,
  cardTitle,
  cardDesc,
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: { xs: 2, md: 4 },
        px: { xs: 1, md: 3 },
        py: { xs: 1.5, md: 4 },
        alignItems: { xs: "center", md: "flex-start" },
        textAlign: { xs: "center", md: "left" },
      }}
    >
      {/* LEFT CONTENT */}
      <Box sx={{ flex: 1, width: "100%" }}>
        <Box sx={{ display: "flex", justifyContent: { xs: "center", md: "flex-start" } }}>
          {tag}
        </Box>

        <Typography
          sx={{
            fontWeight: 700,
            mt: 1,
            mb: 1.5,
            fontSize: { xs: "1.45rem", sm: "1.6rem", md: "2.2rem" },
            lineHeight: 1.25,
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            mb: 2,
            maxWidth: 520,
            mx: { xs: "auto", md: 0 },
            fontSize: { xs: "0.95rem", md: "1rem" },
            lineHeight: 1.6,
          }}
        >
          {subtitle}
        </Typography>

        {/* CTA BUTTONS */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{
            mb: 2,
            alignItems: "center",
            justifyContent: { md: "flex-start" },
          }}
        >
          <Button
            fullWidth
            variant="contained"
            size="large"
            className="hero-cta-primary"
            href={ctaPrimary.link}
            sx={{ maxWidth: { sm: "240px" } }}
          >
            {ctaPrimary.label}
          </Button>

          <Button
            fullWidth
            variant="outlined"
            size="large"
            className="hero-cta-secondary"
            href={ctaSecondary.link}
            sx={{ maxWidth: { sm: "240px" } }}
          >
            {ctaSecondary.label}
          </Button>
        </Stack>

        {/* META */}
        <Stack
          // spacing={0.8}
          sx={{
            flexDirection:{xs:"column",md:"row"},
            fontSize: "0.85rem",
            alignItems: { xs: "center", md: "flex-start" },
           
          }}
        >
          <Typography variant="body2">🚨 Report emergencies instantly </Typography>
          <Typography variant="body2">📍 City-wise helpers </Typography>
          <Typography variant="body2">💙 Made for the public </Typography>
        </Stack>
      </Box>

      {/* INFO CARD */}
      <Paper
        elevation={3}
        sx={{
          mt: { xs: 2, md: 0 },
          p: { xs: 2, md: 3 },
          width: { xs: "100%", md: "350px" },
          borderRadius: 3,
          textAlign: "left",
        }}
      >
        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", mb: 1.5 }}>
          {pills.map((p) => (
            <div key={p} className="hero-pill">
              {p}
            </div>
          ))}
        </Stack>

        <Typography sx={{ fontWeight: 600, mb: 0.5 }}>
          {cardTitle}
        </Typography>

        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {cardDesc}
        </Typography>
      </Paper>
    </Box>
  );
}

export default function HeroWithSearch() {
  const slides = [
    {
      tag: (
        <Box
          sx={{
            backgroundColor: "#d7d7d7",
            px: 2,
            py: 0.5,
            borderRadius: "20px",
            fontSize: "12px",
            width: "fit-content",
          }}
        >
          For Everyone
        </Box>
      ),
      title: (
        <>
          Help Animals Faster —{" "}
          <span style={{ color: "#1976d2" }}>No Confusion</span>.
        </>
      ),
      subtitle:
        "Injured animal? Cruelty? Emergency? Find nearby feeders, rescuers & NGOs instantly. One platform made for the public to get help fast.",
      pills: ["Rescue", "Cruelty", "Medical", "Feeding"],
      ctaPrimary: { label: "Post a Help Request", link: "/help" },
      ctaSecondary: { label: "Find Helpers Near You", link: "/help-request" },
      cardTitle: "Find the right help instantly",
      cardDesc:
        "Search your city and connect directly with trusted animal lovers and NGOs.",
    },
    {
      tag: (
        <Box
          sx={{
            backgroundColor: "#d7d7d7",
            px: 2,
            py: 0.5,
            borderRadius: "20px",
            fontSize: "12px",
            width: "fit-content",
          }}
        >
          Individuals
        </Box>
      ),
      title: (
        <>
          Join a network that{" "}
          <span style={{ color: "#1976d2" }}>animals can rely on</span>.
        </>
      ),
      subtitle:
        "Make a verified public profile as Feeder, Rescuer or Activist. Let people find you when animals need food or medical help.",
      pills: ["Feeders", "Rescuers", "Activists"],
      ctaPrimary: { label: "Join as Individual", link: "/volunteer_register" },
      ctaSecondary: { label: "View nearby cases", link: "/help-request" },
      cardTitle: "Your public rescue profile",
      cardDesc:
        "Show your availability, areas, and services clearly to the public.",
    },
    {
      tag: (
        <Box
          sx={{
            backgroundColor: "#d7d7d7",
            px: 2,
            py: 0.5,
            borderRadius: "20px",
            fontSize: "12px",
            width: "fit-content",
          }}
        >
          NGOs & Shelters
        </Box>
      ),
      title: (
        <>
          Get discovered{" "}
          <span style={{ color: "#1976d2" }}>faster in your city</span>
        </>
      ),
      subtitle:
        "List your NGO or shelter. Add emergency numbers, coverage areas, and build credibility with ratings & resolved cases.",
      pills: ["NGOs", "Shelters"],
      ctaPrimary: { label: "List Your NGO", link: "/ngo_register" },
      ctaSecondary: { label: "Handle Help Requests", link: "/help-request" },
      cardTitle: "Be visible when needed",
      cardDesc:
        "People nearby can reach your team instantly in emergencies.",
    },
  ];

  return (
    <Box
      sx={{
        backgroundColor: "#f2f0f0ff",
        py: { xs: 1.5, md: 6 },
      }}
    >
      <Box sx={{ width: { xs: "100%", md: "90%" }, mx: "auto" }}>
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 5000 }}
          pagination={{ clickable: true }}
          navigation
          spaceBetween={24}
        >
          {slides.map((s, i) => (
            <SwiperSlide key={i}>
              <Slide {...s} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </Box>
  );
}
