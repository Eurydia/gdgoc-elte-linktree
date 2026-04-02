import { Box, Container, CssBaseline, Stack, useTheme } from "@mui/material";
import { useState, useTransition } from "react";
import { ParallaxProvider } from "react-scroll-parallax";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { Hero } from "./components/hero";
import { LinkSection } from "./components/link-section";
import { Remarks } from "./components/remarks";
import { UPCOMING_EVENTS } from "./content/upcoming-events";
import { SOCIAL_LINKS } from "./content/socials";
import { PAST_EVENTS } from "./content/past-events";
import { COMMENT_REMARKS } from "./content/comment-remarks";

function GridBackground({ opacity }: { opacity: number }) {
  const theme = useTheme();
  return (
    <Box
      sx={({ alpha, palette: { divider } }) => {
        const lineColor = alpha(divider, opacity);
        return {
          position: "fixed",
          inset: 0,
          backgroundColor: theme.palette.background.default,
          backgroundImage: `
            linear-gradient(${lineColor} 1px, transparent 1px),
            linear-gradient(90deg, ${lineColor} 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
          pointerEvents: "none",
          zIndex: 0,
          transition: "background-color 0.3s ease",
        };
      }}
    />
  );
}

function AppContent() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleToggleMotion = () => {
    startTransition(() => {
      setReducedMotion((prev) => !prev);
    });
  };

  return (
    <ParallaxProvider>
      <CssBaseline />
      <GridBackground opacity={0.1} />
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Header
          isPending={isPending}
          reducedMotion={reducedMotion}
          onMotionToggle={handleToggleMotion}
        />
        <Container maxWidth="sm">
          <Box sx={{ py: 8, px: 2 }}>
            <Stack spacing={6}>
              <Hero reducedMotion={reducedMotion} />
              <LinkSection label={"Upcoming events"} items={UPCOMING_EVENTS} />
              <LinkSection label={"Connect with us"} items={SOCIAL_LINKS} />
              <LinkSection label={"Past events"} items={PAST_EVENTS} />
            </Stack>
          </Box>
        </Container>
        <Remarks reducedMotion={reducedMotion} items={COMMENT_REMARKS} />
        <Footer />
      </Box>
    </ParallaxProvider>
  );
}

export function App() {
  return <AppContent />;
}
