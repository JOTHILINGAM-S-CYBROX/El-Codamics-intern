import { Box, Button, Container, Link, IconButton, Drawer } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import logo from "../../assets/logo.svg";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { title: "Home", href: "/" },
    { title: "Services", href: "/services" },
    { title: "About us", href: "/about" },
    { title: "Extra Salespage", href: "/sales" },
  ];

  return (
    <>
      <Box
        component="nav"
        sx={{
          position: "sticky",
          top: 0,
          width: "100%",
          backgroundColor: "#FFFFFF",
          zIndex: 1300, // Higher z-index to stay above absolute elements
          fontFamily: "'Kumbh Sans', sans-serif",
          borderBottom: "1px solid #F1F1F1",
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
          <Box
            sx={{
              height: { xs: "70px", md: "80px" }, // Slightly taller for modern feel
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* LOGO - Fixed height to prevent shift */}
            <Box 
              component="img" 
              src={logo} 
              alt="Logo" 
              sx={{ 
                height: { xs: 24, md: 28 }, 
                width: "auto" 
              }} 
            />

            {/* DESKTOP MENU */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: { md: "24px", lg: "32px" }, // Adaptive gap for larger screens
              }}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  sx={{
                    color: "#2E2A5A",
                    textDecoration: "none",
                    fontSize: "15px",
                    fontWeight: 500, // Medium for better legibility
                    transition: "0.3s",
                    "&:hover": { color: "#1B9481" },
                  }}
                >
                  {link.title}
                </Link>
              ))}

              <Button
                variant="contained"
                disableElevation
                sx={{
                  ml: 2,
                  backgroundColor: "#20AD96",
                  textTransform: "none",
                  fontSize: "15px",
                  padding: "10px 24px",
                  fontWeight: 600,
                  borderRadius: "4px",
                  whiteSpace: "nowrap", // Prevents button text wrapping
                  "&:hover": { backgroundColor: "#1B9481" },
                }}
              >
                Get your free guide now
              </Button>
            </Box>

            {/* MOBILE MENU ICON */}
            <IconButton
              edge="end"
              sx={{ 
                display: { xs: "flex", md: "none" },
                color: "#2E2A5A" 
              }}
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Container>
      </Box>

      {/* MOBILE DRAWER */}
      <Drawer 
        anchor="right" 
        open={open} 
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: { width: { xs: "80%", sm: 300 } } // Responsive drawer width
        }}
      >
        <Box sx={{ p: 4 }}>
          {/* Logo in Drawer for brand consistency */}
          <Box component="img" src={logo} alt="Logo" sx={{ height: 24, mb: 4 }} />
          
          {navLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              onClick={() => setOpen(false)}
              sx={{
                display: "block",
                py: 1.5,
                color: "#2E2A5A",
                textDecoration: "none",
                fontSize: "18px", // Larger for touch targets
                fontWeight: 500,
                borderBottom: "1px solid #f5f5f5",
                "&:last-of-type": { borderBottom: "none" }
              }}
            >
              {link.title}
            </Link>
          ))}

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 4,
              py: 1.5,
              backgroundColor: "#20AD96",
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "4px",
              "&:hover": { backgroundColor: "#1B9481" },
            }}
          >
            Get your free guide now
          </Button>
        </Box>
      </Drawer>
    </>
  );
}