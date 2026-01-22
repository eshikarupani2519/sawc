import React from "react";
import AboutFounder from '../components/AboutFounder.jsx'
import Mission from "../components/Mission.jsx"
import TeamSection from "../components/TeamSection.jsx";
import JoinSection from "../components/JoinToTeam.jsx";
const About = () => {
    return (
        <>
           <AboutFounder></AboutFounder>
           <Mission></Mission>
           <TeamSection></TeamSection>
           <JoinSection></JoinSection>
        </>

    );
};

export default About;
