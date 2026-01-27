import { Box, Typography, Button, Container } from "@mui/material";

export default function AboutSection() {
  return (
    <Box
      component="section"
      sx={{
        backgroundColor: "#FFF9F4",
        // Height is auto on mobile to fit text, fixed on desktop for design
        minHeight: { xs: "auto", md: "703px" }, 
        display: "flex",
        alignItems: { xs: "center", md: "flex-start" },
        py: { xs: 10, md: 0 }, // Extra padding for mobile spacing
        fontFamily: "'Kumbh Sans', sans-serif",
        position: "relative", // Ensure the container is the reference for the absolute child
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            maxWidth: "600px",
            textAlign: { xs: "center", md: "left" }, // Center text on mobile
            
            // --- RESPONSIVE POSITIONING ---
            position: { xs: "relative", md: "absolute" }, 
            left: { xs: "0", md: "85px" },           // ✅ x = 85 on desktop
            top: { xs: "0", md: "247px" },          // ✅ y = 247 on desktop
            mx: { xs: "auto", md: "0" },            // Centers the box itself on mobile
          }}
        >
          {/* 1. TAGLINE */}
          <Typography
            sx={{
              fontFamily: "inherit",
              fontSize: "15px",
              fontWeight: 500,
              lineHeight: "24px",
              letterSpacing: "-0.02em",
              color: "#9CA3AF",
              mb: 1,
            }}
          >
            Proven strategies backed by science for success.
          </Typography>

          {/* 2. TITLE */}
          <Typography
            variant="h1"
            sx={{
              fontFamily: "inherit",
              fontSize: { xs: "40px", sm: "56px", md: "72px" },
              fontWeight: 700,
              lineHeight: "1.1",
              letterSpacing: "-0.02em",
              color: "#2E2A5A",
              mb: 3,
            }}
          >
            About me
          </Typography>

          {/* 3. DESCRIPTION */}
          <Typography
            sx={{
              fontFamily: "inherit",
              fontSize: "18px",
              fontWeight: 400,
              lineHeight: "1.6",
              color: "#6B7280",
              mb: 4,
              maxWidth: "545px",
              mx: { xs: "auto", md: "0" },
            }}
          >
            I help people to discover their true potential and live a fulfilling life... 
            Discover the simple 3 steps that I discovered to hack productivity. 
            It just works and it is begin using backed by science. 
            Wanna transform your life?
          </Typography>

          {/* 4. BUTTON */}
          <Button
            variant="contained"
            disableElevation
            sx={{
              backgroundColor: "#20AD96",
              color: "#FFFFFF",
              padding: "16px 32px",
              borderRadius: "4px",
              textTransform: "none",
              fontFamily: "inherit",
              fontSize: "16px",
              fontWeight: 600,
              "&:hover": { backgroundColor: "#1B9481" },
            }}
          >
            Get your free guide now
          </Button>
        </Box>
      </Container>
    </Box>
  );
}