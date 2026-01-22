import React, { useEffect } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import HeroWithSearch from "../components/Hero.jsx";
import RoleCards from "../components/RoleCards.jsx";
import About from "../components/About.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import SearchCard from "../components/SearchCard.jsx";
import '../App.css';
import WhoCanJoin from "../components/WhoCanJoin.jsx";

import CallToAction from "../components/CallToAction.jsx";
import { useLocation } from "react-router-dom";
export default function Home() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.substring(1));
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [hash]);
  return (
    <Box>
      <HeroWithSearch />
      <SearchCard />
      <Container maxWidth="lg" sx={{ py: 2, px: 0 }}>
        <RoleCards />
      </Container>
      <Container maxWidth="lg" sx={{ py: 2, px: 0 }}>
        <About />
      </Container>
      <Container maxWidth="lg" sx={{ py: 2, px: 0 }}>
        <WhoCanJoin />
      </Container>
      <Container maxWidth="lg" sx={{ py: 2, px: 0 }}>
        <HowItWorks />
      </Container>
      <Container maxWidth="lg" sx={{ py: 2, paddingLeft: "0px", paddingRight: "0px" }}> <CallToAction />
      </Container>
    </Box>);
}