import {
  AppBar,
  Box,
  Container,
  CssBaseline,
  Button,
  Stack,
  ThemeProvider,
  Toolbar,
  Typography,
  createTheme,
  useColorScheme,
} from "@mui/material";
import {
  Telegram,
  Instagram,
  LinkedIn,
  GitHub,
  Language,
  Animation,
  LightMode,
  DarkMode,
} from "@mui/icons-material";
import { useState, useEffect, useTransition } from "react";
import { TypeAnimation } from "react-type-animation";
import { Parallax, ParallaxProvider } from "react-scroll-parallax";

// Import monospace fonts from fontsource
import "@fontsource/space-mono/700.css";
import "@fontsource/jetbrains-mono/300.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";

// Theme with colorSchemes for light/dark mode
const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "class",
  },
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
    dark: {
      palette: {
        primary: {
          main: "#8ab4f8",
        },
        secondary: {
          main: "#f28b82",
        },
        background: {
          default: "#0a0a0a",
          paper: "#141414",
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
    url: "https://t.me/your-telegram-group",
    icon: <Telegram />,
    color: "#0088cc",
  },
  {
    label: "Follow on Instagram",
    url: "https://instagram.com/your-instagram",
    icon: <Instagram />,
    color: "#E4405F",
  },
  {
    label: "Connect on LinkedIn",
    url: "https://linkedin.com/company/your-company",
    icon: <LinkedIn />,
    color: "#0A66C2",
  },
  {
    label: "Check our GitHub",
    url: "https://github.com/your-org",
    icon: <GitHub />,
    color: "#6e7681",
  },
  {
    label: "Visit our Website",
    url: "https://your-website.com",
    icon: <Language />,
    color: "#4285F4",
  },
];

const funnyRemarks = [
  "// TODO: fix this later",
  "git commit -m 'it works, don't touch it'",
  "console.log('why?!')",
  "// I have no idea why this works",
  "sudo make me a sandwich",
  "404: Social life not found",
  "while(alive) { eat(); sleep(); code(); }",
];

// Custom hook for scroll progress
function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollHeight > 0 ? window.scrollY / scrollHeight : 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return progress;
}

// Mode Toggle Component using useColorScheme
function ModeToggle() {
  const { mode, setMode } = useColorScheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Button size="small" sx={{ width: 100 }} disabled />;
  }

  const cycleMode = () => {
    const modes: Array<"light" | "dark" | "system"> = [
      "light",
      "dark",
      "system",
    ];
    const currentIndex = modes.indexOf(mode ?? "system");
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setMode(nextMode);
  };

  const getIcon = () => {
    switch (mode) {
      case "light":
        return <LightMode />;
      case "dark":
      default:
        return <DarkMode />;
    }
  };

  const getLabel = () => {
    switch (mode) {
      case "light":
        return "Light";
      case "dark":
        return "Dark";
      default:
        return "System";
    }
  };

  return (
    <Button
      onClick={cycleMode}
      color="inherit"
      startIcon={getIcon()}
      size="small"
      sx={{
        opacity: 0.7,
        "&:hover": { opacity: 1 },
      }}
    >
      <Typography variant="caption">{getLabel()}</Typography>
    </Button>
  );
}

// Grid Background Component
function GridBackground({ opacity }: { opacity: number }) {
  return (
    <Box
      sx={(theme) => ({
        position: "fixed",
        inset: 0,
        backgroundColor: "var(--mui-palette-background-default)",
        backgroundImage:
          theme.palette.mode === "dark"
            ? `linear-gradient(rgba(255, 255, 255, ${opacity}) 1px, transparent 1px),
               linear-gradient(90deg, rgba(255, 255, 255, ${opacity}) 1px, transparent 1px)`
            : `linear-gradient(rgba(0, 0, 0, ${opacity}) 1px, transparent 1px),
               linear-gradient(90deg, rgba(0, 0, 0, ${opacity}) 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
        pointerEvents: "none",
        zIndex: 0,
        transition: "background-color 0.3s ease",
      })}
    />
  );
}

// Progress Bar Component
function ScrollProgressBar({
  progress,
  reducedMotion,
}: {
  progress: number;
  reducedMotion: boolean;
}) {
  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        height: 3,
        width: `${progress * 100}%`,
        background:
          "linear-gradient(90deg, #4285F4, #EA4335, #FBBC04, #34A853)",
        zIndex: 1000,
        transition: reducedMotion ? "none" : "width 0.05s ease-out",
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
        borderColor: "var(--mui-palette-divider)",
        backgroundColor: theme.vars
          ? `rgba(${theme.vars.palette.background.paperChannel} / 0.9)`
          : theme.palette.mode === "dark"
          ? "rgba(20, 20, 20, 0.9)"
          : "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(12px)",
        boxShadow:
          theme.palette.mode === "dark"
            ? "0 4px 20px rgba(0, 0, 0, 0.4)"
            : "0 4px 20px rgba(0, 0, 0, 0.04)",
        color: "var(--mui-palette-text-primary)",
        transition: "all 0.2s ease",
        "&:hover": {
          borderColor: link.color,
          backgroundColor: theme.vars
            ? `rgba(${theme.vars.palette.background.paperChannel} / 0.98)`
            : theme.palette.mode === "dark"
            ? "rgba(30, 30, 30, 0.98)"
            : "rgba(255, 255, 255, 0.98)",
          boxShadow:
            theme.palette.mode === "dark"
              ? `0 4px 24px rgba(0, 0, 0, 0.5), 0 0 0 1px ${link.color}20`
              : `0 4px 24px rgba(0, 0, 0, 0.08), 0 0 0 1px ${link.color}20`,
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
          sx={{
            display: "flex",
            alignItems: "center",
            color: "var(--mui-palette-text-secondary)",
            transition: "color 0.2s ease",
          }}
        >
          {link.icon}
        </Box>
        <Box sx={{ textAlign: "left", flex: 1 }}>
          <Typography variant="body1" component="span" display="block">
            {link.label}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            component="span"
            display="block"
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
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

  const scrollProgress = useScrollProgress();
  const gridOpacity = reducedMotion
    ? 0.04
    : Math.max(0.06 - scrollProgress * 0.04, 0.02);

  const handleToggleMotion = () => {
    startTransition(() => {
      setReducedMotion((prev) => !prev);
    });
  };

  return (
    <ParallaxProvider>
      <CssBaseline />
      <ScrollProgressBar
        progress={scrollProgress}
        reducedMotion={reducedMotion}
      />
      <GridBackground opacity={gridOpacity} />

      {/* Main Content */}
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <AppBar
          position="static"
          color="transparent"
          elevation={0}
          sx={(theme) => ({
            backdropFilter: "blur(16px)",
            backgroundColor: theme.vars
              ? `rgba(${theme.vars.palette.background.defaultChannel} / 0.9)`
              : theme.palette.mode === "dark"
              ? "rgba(10, 10, 10, 0.9)"
              : "rgba(250, 250, 250, 0.9)",
            borderBottom: "1px solid",
            borderColor: "divider",
            transition: "background-color 0.3s ease",
          })}
        >
          <Toolbar>
            <Box sx={{ flexGrow: 1 }} />
            <Stack direction="row" spacing={1}>
              <ModeToggle />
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
              {/* Hero */}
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
                    "GDG ELTE"
                  ) : (
                    <TypeAnimation
                      sequence={["GDG ELTE", 2000]}
                      wrapper="span"
                      cursor
                      repeat={0}
                      speed={50}
                    />
                  )}
                </Typography>
                <Typography
                  variant="h5"
                  color="text.secondary"
                  sx={{ opacity: 0.8 }}
                >
                  Connect with us
                </Typography>
              </Box>

              {/* Social Links */}
              <Stack spacing={2}>
                {socialLinks.map((link) => (
                  <SocialLinkButton key={link.label} link={link} />
                ))}
              </Stack>
            </Stack>
          </Box>
        </Container>

        {/* Parallax Funny Remarks */}
        <Box sx={{ overflow: "hidden" }}>
          {funnyRemarks.map((remark, index) => (
            <Box
              key={remark}
              sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Parallax
                translateX={index % 2 === 0 ? [-50, 30] : [50, -30]}
                opacity={[0, 1, 1, 0]}
                easing="easeOutQuad"
                disabled={reducedMotion}
              >
                <Typography
                  variant="h5"
                  sx={{
                    textAlign: "center",
                    color: "text.secondary",
                    opacity: 0.6,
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

        {/* Footer */}
        <Box
          component="footer"
          sx={(theme) => ({
            py: 4,
            textAlign: "center",
            borderTop: "1px solid",
            borderColor: "divider",
            backdropFilter: "blur(16px)",
            backgroundColor:
              theme.palette.mode === "dark"
                ? "rgba(14, 14, 14, 0.85)"
                : "rgba(250, 250, 250, 0.85)",
            transition: "background-color 0.3s ease",
          })}
        >
          <Typography variant="caption" color="text.secondary">
            Made with ☕ by GDG ELTE
          </Typography>
        </Box>
      </Box>
    </ParallaxProvider>
  );
}

export function App() {
  return (
    <ThemeProvider theme={theme} defaultMode="system">
      <AppContent />
    </ThemeProvider>
  );
}
