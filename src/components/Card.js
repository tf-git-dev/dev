import { Heading, HStack, Image, Text, VStack, Box, Icon } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  return (
    <Box
      borderRadius="lg"
      overflow="hidden"
      backgroundColor="white"
      boxShadow="md"
      _hover={{ boxShadow: "xl" }}
    >
      {/* Project image with curved bottom corners */}
      <Image
        src={imageSrc}
        alt={title}
        width="100%"
        height="200px"
        objectFit="cover"
        borderBottomRadius="lg"
      />

      {/* Project details */}
      <VStack align="start" spacing={4} p={6}>
        <Heading as="h3" size="md" color="gray.800">
          {title}
        </Heading>
        <Text fontSize="sm" color="gray.600">
          {description}
        </Text>
        <HStack spacing={2} pt={2}>
          <Text fontSize="sm" fontWeight="semibold" color="black">
            See more
          </Text>
          <FontAwesomeIcon icon={faArrowRight} size="1x" style={{ color: "black" }} />
        </HStack>
      </VStack>
    </Box>
  );
};

export default Card;
