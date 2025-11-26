import {
  Animation,
  Instagram,
  Language,
  Photo,
  Telegram,
} from "@mui/icons-material";
import {
  AppBar,
  Box,
  Button,
  Container,
  CssBaseline,
  Stack,
  ThemeProvider,
  Toolbar,
  Typography,
  alpha,
  createTheme,
} from "@mui/material";
import { useState, useTransition } from "react";
import { Parallax, ParallaxProvider } from "react-scroll-parallax";
import { TypeAnimation } from "react-type-animation";

// Import monospace fonts from fontsource
import "@fontsource/jetbrains-mono/300.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/space-mono/700.css";

// Theme with colorSchemes for light/dark mode
const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#4285F4",
        },
        secondary: {
          main: "#EA4335",
        },
        background: {
          default: "#fafafa",
          paper: "#ffffff",
        },
      },
    },
  },
  typography: {
    fontFamily: '"JetBrains Mono", monospace',
    h1: {
      fontFamily: '"Space Mono", monospace',
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h5: {
      fontWeight: 300,
      letterSpacing: "0.01em",
    },
    body1: {
      fontWeight: 500,
    },
    caption: {
      fontWeight: 400,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          justifyContent: "flex-start",
          padding: "16px 24px",
        },
      },
    },
  },
});

interface SocialLink {
  label: string;
  url: string;
  icon: React.ReactNode;
  color: string;
}

const socialLinks: SocialLink[] = [
  {
    label: "Join our Telegram",
    url: "https://t.me/gdgelte",
    icon: <Telegram />,
    color: "#0088cc",
  },
  {
    label: "Follow us on Instagram",
    url: "https://www.instagram.com/gdg_elte",
    icon: <Instagram />,
    color: "#E4405F",
  },
  {
    label: "Our Thread",
    url: "https://www.threads.com/@gdg_elte",
    icon: <Instagram sx={{ visibility: "hidden" }} />,
    color: "#000000",
  },
  {
    label: "Meet the team!",
    url: "https://gdg.community.dev/gdg-on-campus-eotvos-lorand-university-budapest-hungary/",
    icon: <Language />,
    color: "#4285F4",
  },
];

const recentEvents: SocialLink[] = [
  {
    label: "DevFest Budapest 2025 Recap",
    url: "https://drive.google.com/drive/folders/1ZuQa7gjrR8FNtHiCAxlKP0iUjRnvZOmm",
    icon: <Photo />,
    color: "#4285F4",
  },
];

const funnyRemarks = [
  "// TODO: Dark mode",
  "Also isn't the background a bit bland?",
  "No, no, it's minimalism",
  "It's cleaner",
  "Fyi our LinkedIn url is broken",
  "Someone should do something about that",
  "...Yeah",
];

// Grid Background Component
function GridBackground({ opacity }: { opacity: number }) {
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

// Social Link Button Component
function SocialLinkButton({ link }: { link: SocialLink }) {
  return (
    <Button
      component="a"
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      variant="outlined"
      size="large"
      fullWidth
      sx={(theme) => ({
        borderColor: theme.palette.divider,
        backgroundColor: alpha(theme.palette.background.paper, 0.8),
        backdropFilter: "blur(12px)",
        boxShadow: `0 4px 20px ${alpha(theme.palette.common.black, 0.04)}`,
        color: theme.palette.text.primary,
        transition: "all 0.2s ease",
        "&:hover": {
          borderColor: link.color,
          backgroundColor: alpha(theme.palette.background.paper, 0.95),
          boxShadow: `0 4px 24px ${alpha(
            theme.palette.common.black,
            0.08
          )}, 0 0 0 1px ${alpha(link.color, 0.12)}`,
          "& .link-icon": {
            color: link.color,
          },
        },
      })}
    >
      <Box
        sx={{ display: "flex", alignItems: "center", width: "100%", gap: 2 }}
      >
        <Box
          className="link-icon"
          sx={(theme) => ({
            display: "flex",
            alignItems: "center",
            color: theme.palette.text.secondary,
            transition: "color 0.2s ease",
          })}
        >
          {link.icon}
        </Box>
        <Box sx={{ textAlign: "left", flex: 1, width: "100%" }}>
          <Typography variant="body1" component="span" display="block">
            {link.label}
          </Typography>
          <Typography
            variant="caption"
            color="textSecondary"
            component="span"
            display="block"
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              width: "80%",
            }}
          >
            {link.url.replace(/^https?:\/\//, "")}
          </Typography>
        </Box>
      </Box>
    </Button>
  );
}

// Main App Content (needs to be inside ThemeProvider to use useColorScheme)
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
        <AppBar
          position="static"
          color="transparent"
          elevation={0}
          sx={(theme) => ({
            backgroundColor: alpha(theme.palette.background.default, 0.85),
            borderBottom: "1px solid",
            borderColor: theme.palette.divider,
          })}
        >
          <Toolbar>
            <Box sx={{ flexGrow: 1 }} />
            <Stack direction="row" spacing={1}>
              <Button
                onClick={handleToggleMotion}
                color={reducedMotion ? "primary" : "inherit"}
                startIcon={<Animation />}
                size="small"
                disabled={isPending}
                sx={{
                  opacity: reducedMotion ? 1 : 0.7,
                  "&:hover": { opacity: 1 },
                }}
              >
                <Typography variant="caption">
                  {reducedMotion ? "Motion: Off" : "Motion: On"}
                </Typography>
              </Button>
            </Stack>
          </Toolbar>
        </AppBar>

        <Container maxWidth="sm">
          <Box sx={{ py: 8, px: 2 }}>
            <Stack spacing={6}>
              <Box textAlign="center">
                <Typography
                  variant="h1"
                  component="h1"
                  sx={{
                    fontSize: { xs: "2.5rem", sm: "3.5rem" },
                    mb: 2,
                    minHeight: { xs: "3rem", sm: "4rem" },
                  }}
                >
                  {reducedMotion ? (
                    "GDGoC ELTE"
                  ) : (
                    <TypeAnimation
                      sequence={["GDGoC ELTE", 2000]}
                      wrapper="span"
                      cursor
                      repeat={0}
                      speed={50}
                    />
                  )}
                </Typography>
                <Typography
                  variant="h5"
                  color="textSecondary"
                  sx={{ opacity: 0.8 }}
                >
                  Connect with us
                </Typography>
              </Box>

              <Stack spacing={2}>
                {socialLinks.map((link) => (
                  <SocialLinkButton key={link.label} link={link} />
                ))}
              </Stack>
              <Box textAlign="center">
                <Typography
                  variant="h5"
                  color="textSecondary"
                  sx={{ opacity: 0.8 }}
                >
                  Recent events
                </Typography>
              </Box>
              <Stack spacing={2}>
                {recentEvents.map((link) => (
                  <SocialLinkButton key={link.label} link={link} />
                ))}
              </Stack>
            </Stack>
          </Box>
        </Container>

        <Box sx={{ overflow: "hidden" }}>
          {funnyRemarks.map((remark) => (
            <Box
              key={remark}
              sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Parallax opacity={[0, 1, "easeInOut"]} disabled={reducedMotion}>
                <Typography
                  variant="h5"
                  color="textSecondary"
                  sx={{
                    textAlign: "center",
                    fontStyle: "italic",
                    whiteSpace: "nowrap",
                    px: 2,
                  }}
                >
                  {remark}
                </Typography>
              </Parallax>
            </Box>
          ))}
        </Box>

        <Box
          component="footer"
          sx={(theme) => ({
            py: 4,
            textAlign: "center",
            borderTop: "1px solid",
            borderColor: theme.palette.divider,
            backdropFilter: "blur(16px)",
            backgroundColor: alpha(theme.palette.background.default, 0.85),
          })}
        >
          <Typography variant="caption" color="textSecondary">
            By GDGoC ELTE
          </Typography>
        </Box>
      </Box>
    </ParallaxProvider>
  );
}

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <AppContent />
    </ThemeProvider>
  );
}
