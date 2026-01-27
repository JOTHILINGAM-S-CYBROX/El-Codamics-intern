import { Box, Typography } from "@mui/material";
import { StatIcon } from "./StatIcon";

export default function FloatingStatsCard() {
  return (
    <Box
      sx={{
        // 1. DYNAMIC POSITIONING
        // Desktop: Floating (Absolute) | Mobile: Part of the flow (Relative)
        position: { xs: "relative", md: "absolute" },
        
        // Desktop specs from Figma
        left: { md: "1204px" },
        top: { xs: "20px", md: "353px" }, // Margin-top on mobile, absolute Y on desktop
        
        // Horizontal centering on mobile
        margin: { xs: "0 auto", md: "0" }, 
        
        // 2. DIMENSIONS
        width: "180px",
        height: "198px",
        
        // 3. AUTO LAYOUT
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2px 10px",
        gap: "24px",

        // 4. VISUAL STYLE
        backgroundColor: "#FFFFFF",
        borderRadius: "16px",
        boxShadow: "0px 20px 50px rgba(46, 42, 90, 0.1)", 
        zIndex: 100,

        // Prevent it from disappearing or causing a scrollbar
        maxWidth: "90%",
      }}
    >
      <StatIcon />

      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
        <Typography
          sx={{
            width: "114px",
            fontFamily: "'Kumbh Sans', sans-serif",
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: "24px",
            letterSpacing: "-0.02em",
            color: "#2E2A5A",
            textAlign: "center",
          }}
        >
          More than 250+
        </Typography>

        <Typography
          sx={{
            width: "111px",
            fontFamily: "'Kumbh Sans', sans-serif",
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: "24px",
            letterSpacing: "-0.02em",
            color: "#9CA3AF",
            textAlign: "center",
          }}
        >
          Online Sessions
        </Typography>
      </Box>
    </Box>
  );
}