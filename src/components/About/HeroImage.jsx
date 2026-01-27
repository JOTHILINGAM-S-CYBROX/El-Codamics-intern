import { Box } from "@mui/material";
// Using the profile image asset
import heroPortrait from "../../assets/profile.jpg"; 

export default function HeroImage() {
  return (
    <Box
      component="img"
      src={heroPortrait}
      alt="Coach Portrait"
      // Inside HeroImage.jsx sx:
      sx={{
        // DESKTOP: Stays absolute at your exact X/Y coordinates
        // MOBILE: Becomes relative so it doesn't float off-screen
        position: { xs: "relative", md: "absolute" },
        left: { xs: "auto", md: "812px" }, 
        top: { xs: "20px", md: "160px" },

        width: { xs: "90%", md: "462px" },
        height: { xs: "auto", md: "580px" },
        
        display: "block",
        mx: { xs: "auto", md: "0" }, // Centers only on mobile
        zIndex: 1, 
        objectFit: "cover",
      }}    />
  );
}