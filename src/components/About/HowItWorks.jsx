import React from "react";
import { Box, Typography } from "@mui/material";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import EventOutlinedIcon from "@mui/icons-material/EventOutlined";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";

export default function HowItWorksSection() {
  const steps = [
    { icon: <SearchOutlinedIcon />, title: "Ready to start? Let’s talk!" },
    { icon: <EventOutlinedIcon />, title: "Ready to start? Let’s talk!" },
    { icon: <ChatBubbleOutlineOutlinedIcon />, title: "Ready to start? Let’s talk!" },
    { icon: <PersonOutlineOutlinedIcon />, title: "Ready to start? Let’s talk!" },
    { icon: <NotificationsNoneOutlinedIcon />, title: "Ready to start? Let’s talk!" },
    { icon: <ForumOutlinedIcon />, title: "Ready to start? Let’s talk!" }
  ];

  return ( 
    <Box 
      component="section"
      sx={{ 
        // 1. RESPONSIVE POSITIONING
        // Desktop: Absolute at Y:1978 | Mobile: Relative for natural flow
        position: { xs: "relative", md: "absolute" },
        left: 0,
        top: { xs: "0", md: "1978px" }, 
        width: "100%", 
        maxWidth: "1440px",
        minHeight: { xs: "auto", md: "824px" }, 
        
        // 2. LAYOUT SPECS
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        px: { xs: 2, md: 0 },   // Added padding for mobile edges
        py: { xs: "64px", md: "96px" },
        gap: { xs: "40px", md: "64px" }, 
        
        backgroundColor: "#FFFFFF",
        overflow: "hidden"
      }}
    >
      {/* HEADER GROUP */}
      <Box sx={{ textAlign: "center", maxWidth: "800px" }}>
        <Typography 
          sx={{ 
            fontFamily: "'Kumbh Sans', regular",
            fontSize: "16px", 
            fontWeight: 500,
            color: "#4a556c79", 
            mb: 1.5,
            textTransform: "uppercase",
            letterSpacing: "1px"
          }}
        >
          How does it work?
        </Typography>

        <Typography
          sx={{
            fontFamily: "'Kumbh Sans', sans-serif",
            fontSize: { xs: "28px", md: "36px" }, // Slightly smaller on mobile
            fontWeight: 800,
            lineHeight: { xs: "36px", md: "44px" },
            letterSpacing: { xs: "-1px", md: "-2px" },
            color: "#333461",
            width: { xs: "100%", md: "768px" },
            maxWidth: "100%",
            mb: 2
          }}
        >
          Are you ready to transform your life?
        </Typography>

        <Typography
          sx={{
            fontFamily: "'Kumbh Sans', sans-serif",
            fontSize: "20px",
            fontWeight: 400,
            lineHeight: "30px",
            color: "rgba(74, 85, 108, 0.7)",
            width: { xs: "100%", md: "768px" },
            maxWidth: "100%",
            mx: "auto"
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua minim veniam.
        </Typography>
      </Box>

      {/* STEPS GRID - Responsive Column Switching */}
      <Box
        sx={{
          display: "grid",
          // 1 col on mobile, 2 on tablet, 3 on desktop
          gridTemplateColumns: { 
            xs: "1fr", 
            sm: "repeat(2, 1fr)", 
            md: "repeat(3, 350px)" 
          },
          gap: { xs: "32px", md: "48px" },
          justifyContent: "center",
          width: "100%",
          maxWidth: "1200px" // Bounds the grid on large screens
        }}
      >
        {steps.map((item, index) => (
          <Box key={index} sx={{ textAlign: "center", px: { xs: 2, md: 0 } }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                backgroundColor: "rgba(22,160,133,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                color: "#16A085",
                boxShadow: "0px 6px 20px rgba(22,160,133,0.12)",
                mb: 2
              }}
            >
              {React.cloneElement(item.icon, {
                sx: { fontSize: 22 },
              })}
            </Box>

            <Typography
              sx={{
                fontFamily: "'Kumbh Sans', sans-serif",
                fontSize: "20px",
                fontWeight: 700,
                color: "#333461",
                mb: 1.5
              }}
            >
              {item.title}
            </Typography>

            <Typography 
              sx={{ 
                fontFamily: "'Kumbh Sans', sans-serif",
                color: "#6B7280", 
                fontSize: "15px",
                lineHeight: "1.6",
                maxWidth: "320px",
                mx: "auto"
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt.
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}