import React from "react";
import { Avatar, Heading, VStack } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";
import avatar from "../images/avatar.jpg";

const greeting = "Hello, I am Alfredo Mompó Peris!";
const bio1 = "Double degree in Computer Engineering and Business Administration at UPV";
const bio2 = "Passionate full-stack developer specialized in React";

const LandingSection = () => (
  <FullScreenSection
    justifyContent="center"
    alignItems="center"
    isDarkBackground
    backgroundColor="#1E3A8A"
  >
    <VStack spacing={4}>
      <Avatar size="2xl" src={avatar} />
      <Heading as="h1" size="xl">{greeting}</Heading>
      <Heading as="h2" size="md">{bio1}</Heading>
      <Heading as="h2" size="md">{bio2}</Heading>
    </VStack>
  </FullScreenSection>
);

export default LandingSection;
