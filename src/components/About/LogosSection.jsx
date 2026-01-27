import { Box, Typography } from "@mui/material";
import { Layers, Zap, Circle, Package, Sigma } from "lucide-react";

export default function LogosSection() {
  const companyLogos = [
    { name: "Layers", icon: <Layers size={28} /> },
    { name: "Sisyphus", icon: <Zap size={28} /> },
    { name: "Circoole", icon: <Circle size={28} /> },
    { name: "Catalog", icon: <Package size={28} /> },
    { name: "Quotient", icon: <Sigma size={28} /> },
  ];

  return (
    <Box
      component="section"
      sx={{
        // 1. RESPONSIVE POSITIONING
        // Absolute for desktop at Figma Y:737, Relative for mobile to flow naturally
        position: { xs: "relative", md: "absolute" },
        left: 0,
        top: { xs: "0", md: "737px" },
        
        // 2. DIMENSIONS
        width: "100%", 
        maxWidth: "1440px",
        height: { xs: "auto", md: "296px" },
        
        // 3. LAYOUT
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        py: { xs: 6, md: 0 }, // Vertical padding for mobile flow
        backgroundColor: "#FFFFFF",
        zIndex: 2,
        overflow: "hidden"
      }}
    >
      <Typography
        sx={{
          textAlign: "center",
          fontSize: "14px",
          fontFamily: "'Kumbh Sans', sans-serif",
          color: "#6B7280",
          mb: "32px",
          px: 2 // Mobile safety padding
        }}
      >
        From startups to the world's largest companies
      </Typography>

      <Box 
        sx={{ 
          display: "flex", 
          // Wrap logos onto new lines on mobile, single row on desktop
          flexWrap: { xs: "wrap", md: "nowrap" },
          justifyContent: "center", 
          alignItems: "center", 
          gap: { xs: "32px", md: "64px" },
          px: 4 // Horizontal padding for small screens
        }}
      >
        {companyLogos.map((item) => (
          <Box 
            key={item.name} 
            sx={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "12px",
              // Ensure logos don't shrink too small on mobile
              flexShrink: 0 
            }}
          >
            <Box sx={{ display: "flex", color: "#9CA3AF" }}>{item.icon}</Box>
            <Typography 
              sx={{ 
                fontSize: { xs: "20px", md: "24px" }, 
                fontWeight: 700, 
                fontFamily: "'Kumbh Sans', sans-serif", 
                color: "#333461" 
              }}
            >
              {item.name}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}