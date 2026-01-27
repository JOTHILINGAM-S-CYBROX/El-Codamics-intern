import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useState } from "react";

const faqs = [
  {
    q: "How long does the coaching process take?",
    a: "Yes, you can try us for free for 30 days. If you want, we'll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible."
  },
  {
    q: "What if I wanted to end my coaching engagement?",
    a: "You can cancel anytime. There are no long-term commitments."
  },
  {
    q: "Can I change through coaching?",
    a: "Absolutely. Coaching is designed to help you unlock growth and clarity."
  },
  {
    q: "How often do we meet?",
    a: "Most clients meet weekly or bi-weekly depending on goals."
  }
];

export default function FAQSection() {
  const [expanded, setExpanded] = useState(0);

  // Handle accordion toggle
  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box
      component="section"
      sx={{
        // 1. RESPONSIVE POSITIONING
        position: { xs: "relative", md: "absolute" },
        left: 0,
        top: { xs: "0", md: "2802px" },
        width: "100%",
        maxWidth: "1440px",

        minHeight: { xs: "auto", md: "959px" },
        height: "auto",

        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        py: { xs: "64px", md: "96px" },
        px: { xs: 2, md: 0 }, // Edge padding for mobile
        gap: { xs: "48px", md: "64px" },

        backgroundColor: "#FFFFFF"
      }}
    >
      {/* HEADER */}
      <Box sx={{ width: "100%", maxWidth: "1280px", textAlign: "center" }}>
        <Typography
          sx={{
            fontFamily: "'Kumbh Sans', sans-serif",
            fontSize: { xs: "32px", md: "48px" },
            fontWeight: 800,
            lineHeight: { xs: "40px", md: "56px" },
            letterSpacing: "-1px",
            color: "#333461",
            m: 0
          }}
        >
          Good to know.
        </Typography>

        <Typography
          sx={{
            fontFamily: "'Kumbh Sans', sans-serif",
            fontSize: "18px",
            lineHeight: "28px",
            color: "#6B7280",
            mt: 1
          }}
        >
          Everything you need to know about my services.
        </Typography>
      </Box>

      {/* FAQ LIST */}
      <Box sx={{ width: "100%", maxWidth: "768px" }}>
        {faqs.map((item, index) => {
          const isOpen = expanded === index;

          return (
            <Accordion
              key={index}
              expanded={expanded === index}
              onChange={handleChange(index)}
              sx={{
                backgroundColor: "transparent",
                borderBottom: "1px solid #E5E7EB",
                boxShadow: "none",
                borderRadius: 0,
                "&:before": { display: "none" },
                "&.Mui-expanded": {
                  margin: 0,
                },
              }}
            >
            <AccordionSummary
              sx={{
                px: 0,
                py: { xs: "16px", md: "24px" },
                outline: "none !important",
                "& .MuiAccordionSummary-content": {
                  margin: 0,
                  fontFamily: "'Kumbh Sans', sans-serif",
                  fontSize: { xs: "18px", md: "20px" },
                  fontWeight: 700,
                  color: "#333461"
                }
              }}
              expandIcon={
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    border: "2px solid #16A085",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#16A085",
                    flexShrink: 0
                  }}
                >
                  {isOpen ? <RemoveIcon /> : <AddIcon />}
                </Box>
              }
            >
              {item.q}
            </AccordionSummary>

            <AccordionDetails
              sx={{
                px: 0,
                pb: "32px",
                fontFamily: "'Kumbh Sans', sans-serif",
                fontSize: "16px",
                lineHeight: "24px",
                color: "#4B5563"
              }}
            >
              {item.a}
            </AccordionDetails>
            </Accordion>
          );
        })}
      </Box>

      {/* CTA BOX */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "1216px",
          minHeight: { xs: "auto", md: "206px" },
          backgroundColor: "#FAF8F6",
          borderRadius: "16px",
          p: { xs: 4, md: 0 }, // Padding for mobile layout
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "24px",
          boxSizing: "border-box"
        }}
      >
        <Box sx={{ textAlign: "center" }}>
          <Typography
            sx={{
              width: "100%",
              maxWidth: "768px",
              fontFamily: "'Kumbh Sans', sans-serif",
              fontSize: "20px",
              fontWeight: 800,
              lineHeight: "30px",
              color: "#333461",
              m: 0
            }}
          >
            Still have questions?
          </Typography>

          <Typography
            sx={{
              width: "100%",
              maxWidth: "768px",
              fontFamily: "'Kumbh Sans', sans-serif",
              fontSize: "18px",
              fontWeight: 400,
              lineHeight: "28px",
              color: "#6B7280",
              mt: 1
            }}
          >
            Can’t find the answer you’re looking for? Please chat to our friendly team.
          </Typography>
        </Box>

        <Button
          variant="contained"
          sx={{
            width: { xs: "100%", sm: "250px" },
            height: "44px",
            backgroundColor: "#20AD96",
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 500,
            borderRadius: "8px",
            "&:hover": { backgroundColor: "#1B9A86" }
          }}
        >
          Get in touch
        </Button>
      </Box>
    </Box>
  );
}