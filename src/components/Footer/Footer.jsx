import { Box, Typography, Button, TextField } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FacebookIcon from "@mui/icons-material/Facebook";
import SportsBasketballIcon from "@mui/icons-material/SportsBasketball";

export default function FooterSection() {
  return (
    <Box
      component="footer"
      sx={{
        // 1. RESPONSIVE POSITIONING
        position: { xs: "relative", md: "absolute" },
        left: 0,
        top: { xs: "0", md: "3797px" },

        width: "100%",
        maxWidth: "1440px",
        minHeight: { xs: "auto", md: "617px" },
        backgroundColor: "#FFFFFF",
        fontFamily: "'Kumbh Sans', sans-serif",
      }}
    >
      {/* ================= NEWSLETTER BAR ================= */}
      <Box 
        sx={{ 
          backgroundColor: "#FAF8F6",
          py: "64px",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          px: { xs: 2, md: 0 }
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: "1140px",
            display: "flex",
            // Stack vertically on mobile, row on desktop
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: { xs: 4, md: 0 }
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: { xs: "24px", md: "28px" },
                fontWeight: 800,
                color: "#333461",
                fontFamily: "'Kumbh Sans', sans-serif",
                mb: 1
              }}
            >
              Get notified when I publish new articles
            </Typography>
            <Typography sx={{ color: "#6B7280", fontFamily: "'Kumbh Sans', sans-serif" }}>
              Stay up to date with the latest news, announcements, and articles.
            </Typography>
          </Box>

          <Box 
            sx={{ 
              display: "flex", 
              flexDirection: { xs: "column", sm: "row" },
              gap: 2, 
              width: { xs: "100%", md: "auto" } 
            }}
          >
            <TextField
              placeholder="Enter your email"
              size="small"
              sx={{
                backgroundColor: "#fff",
                borderRadius: "8px",
                width: { xs: "100%", md: "300px" },
                "& .MuiOutlinedInput-root": {
                   fontFamily: "'Kumbh Sans', sans-serif",
                }
              }}
            />
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#16A085",
                color: "#fff",
                px: 4,
                py: { xs: 1.5, md: 1 },
                textTransform: "none",
                borderRadius: "8px",
                fontWeight: 700,
                fontFamily: "'Kumbh Sans', sans-serif",
                "&:hover": { backgroundColor: "#138D75" }
              }}
            >
              Subscribe
            </Button>
          </Box>
        </Box>
      </Box>

      {/* ================= FOOTER CONTENT ================= */}
      <Box sx={{ px: { xs: "24px", md: "150px" }, pt: "80px", pb: "40px" }}>
        <Box
          sx={{
            display: "grid",
            // 1 column on mobile, 3 on desktop
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1.5fr 1fr 2fr" },
            gap: { xs: "40px", md: "100px" },
            pb: "60px",
          }}
        >
          {/* BRAND */}
          <Box sx={{ gridColumn: { xs: "1 / -1", md: "auto" } }}>
            <Typography sx={{ fontWeight: 700, color: "#333461", mb: 2, fontSize: "20px" }}>
              Happy Coaching
            </Typography>
            <Typography sx={{ color: "#6B7280", maxWidth: "320px", lineHeight: 1.6 }}>
              Design amazing digital experiences that create more happy in the world.
            </Typography>
          </Box>

          {/* PAGES */}
          <Box>
            <Typography sx={{ fontWeight: 700, color: "#333461", mb: 3 }}>
              Pages
            </Typography>
            {["Home", "Services", "About us", "Extra Sales", "Free guide"].map((item) => (
              <Typography key={item} sx={{ color: "#6B7280", mb: 1.5, cursor: "pointer", "&:hover": { color: "#16A085" } }}>
                {item}
              </Typography>
            ))}
          </Box>

          {/* CONTACT */}
          <Box>
            <Typography sx={{ fontWeight: 700, color: "#333461", mb: 3 }}>
              Contact
            </Typography>
            <Typography sx={{ color: "#6B7280", mb: 1.5 }}>+123 456 789</Typography>
            <Typography sx={{ color: "#6B7280", mb: 1.5 }}>hello@happydigital.nl</Typography>
            <Typography sx={{ color: "#6B7280", mb: 1.5 }}>Instagram</Typography>
            <Typography sx={{ color: "#6B7280" }}>LinkedIn</Typography>
          </Box>
        </Box>

        {/* ================= BOTTOM BAR ================= */}
        <Box
          sx={{
            pt: "32px",
            borderTop: "1px solid #E5E7EB",
            display: "flex",
            flexDirection: { xs: "column-reverse", md: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: { xs: 3, md: 0 }
          }}
        >
          <Typography sx={{ color: "#9CA3AF", fontSize: "14px" }}>
            Made with ❤️ by HappyDigital
          </Typography>
          <Box sx={{ display: "flex", gap: 3, color: "#9CA3AF" }}>
            <LinkedInIcon sx={{ cursor: "pointer", "&:hover": { color: "#333461" } }} />
            <FacebookIcon sx={{ cursor: "pointer", "&:hover": { color: "#333461" } }} />
            <SportsBasketballIcon sx={{ cursor: "pointer", "&:hover": { color: "#333461" } }} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}