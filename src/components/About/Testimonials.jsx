import { Box, Typography, Avatar } from "@mui/material";

export default function TestimonialsSection() {
  const reviews = [
    {
      text: "I gained so much confidence in my ability to connect and deepen my relationships with people.",
      name: "Jane",
      img: "https://i.pravatar.cc/150?img=5"
    },
    {
      text: "Denise helped me organise my diet. Highly recommend her services!",
      name: "Catherine",
      img: "https://i.pravatar.cc/150?img=9"
    },
    {
      text: "I gained so much confidence in my ability to connect and deepen my relationships with people.",
      name: "Jane",
      img: "https://i.pravatar.cc/150?img=10"
    }
  ];

  return (
    <Box
      component="section"
      sx={{
        position: { xs: "relative", md: "absolute" },
        left: 0,
        top: { xs: "0", md: "1033px" },
        width: "100%",
        maxWidth: "1440px",
        height: { xs: "auto", md: "879px" },
        backgroundColor: "#FAF8F6",
        py: { xs: 8, md: 0 },
        overflowX: "hidden" // Keeps the section contained
      }}
    >
      <Typography
        sx={{
          position: { xs: "relative", md: "absolute" },
          left: { xs: "0", md: "150px" },
          top: { xs: "0", md: "120px" },
          width: { xs: "90%", md: "530px" },
          textAlign: { xs: "center", md: "left" },
          mx: { xs: "auto", md: "0" },
          mb: { xs: 6, md: 0 },
          fontFamily: "'Kumbh Sans', sans-serif",
          fontSize: { xs: "32px", sm: "40px", md: "48px" }, 
          fontWeight: 800,
          lineHeight: { xs: "40px", md: "56px" },
          letterSpacing: "-1px",
          color: "#333461"
        }}
      >
        Hear out what my clients say about me.
      </Typography>

      {/* SLIDEABLE CONTAINER FOR MOBILE / GRID FOR DESKTOP */}
      <Box
        sx={{
          position: { xs: "relative", md: "absolute" },
          top: { xs: "0", md: "300px" },
          left: { xs: "0", md: "150px" },
          width: { xs: "100%", md: "1140px" },
          
          // --- SLIDEABLE LOGIC ---
          display: { xs: "flex", md: "grid" }, // Flex on mobile for side-by-side sliding
          overflowX: { xs: "auto", md: "visible" }, // Enable horizontal scroll on mobile
          scrollSnapType: { xs: "x mandatory", md: "none" }, // Snaps to cards
          scrollbarWidth: "none", // Hides scrollbar (Firefox)
          "&::-webkit-scrollbar": { display: "none" }, // Hides scrollbar (Chrome/Safari)
          px: { xs: 3, md: 0 },
          pb: { xs: 4, md: 0 }, // Space for swipe gesture
          
          gridTemplateColumns: { md: "repeat(3, 1fr)" },
          gap: "32px",
          boxSizing: "border-box"
        }}
      >
        {reviews.map((item, i) => (
          <Box
            key={i}
            sx={{
              backgroundColor: "#FFFFFF",
              padding: { xs: "32px", md: "48px" },
              borderRadius: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              
              // --- SLIDEABLE ITEM SPECS ---
              flexShrink: { xs: 0, md: 1 }, // Prevents shrinking on mobile flex
              width: { xs: "280px", sm: "320px", md: "auto" }, // Fixed width for sliding cards
              scrollSnapAlign: "center", // Snaps card to center of screen
              
              transform: { md: i === 1 ? "scale(0.96)" : "scale(1)", xs: "none" },
              boxShadow:
                i === 1
                  ? "0px 4px 12px rgba(46, 42, 90, 0.04)"
                  : "0px 16px 40px rgba(46, 42, 90, 0.08)",
              transition: "all 0.3s ease"
            }}
          >
            <Typography
              sx={{
                fontFamily: "'Kumbh Sans', Regular",
                fontWeight: 800,
                fontSize: "30px",
                color: i === 0 ? "#1B9481" : "grey.300",
                mb: "16px"
              }}
            >
              5/5
            </Typography>

            <Typography
              sx={{
                fontFamily: "'Kumbh Sans', sans-serif",
                fontSize: "18px",
                fontWeight: 400,
                lineHeight: "28px",
                color: "#4B5563",
                mb: "32px"
              }}
            >
              “{item.text}”
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginTop: "auto"
              }}
            >
              <Avatar src={item.img} sx={{ width: 40, height: 40 }} />
              <Typography
                sx={{
                  fontFamily: "'Kumbh Sans', sans-serif",
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#333461"
                }}
              >
                {item.name}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}