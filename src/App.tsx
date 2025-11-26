import {
  AppBar,
  Box,
  Container,
  CssBaseline,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Slide,
  Stack,
  ThemeProvider,
  Toolbar,
  Typography,
  useScrollTrigger,
} from "@mui/material";
import {
  Telegram,
  Instagram,
  LinkedIn,
  GitHub,
  Language,
  AccessibilityNew,
} from "@mui/icons-material";
import type { FC } from "react";
import { useState } from "react";
import { MainTheme as mainTheme } from "./theme";

interface SocialLink {
  label: string;
  url: string;
  icon: React.ReactNode;
}

const socialLinks: SocialLink[] = [
  {
    label: "Join our Telegram group",
    url: "https://t.me/your-telegram-group",
    icon: <Telegram />,
  },
  {
    label: "Follow us on Instagram",
    url: "https://instagram.com/your-instagram",
    icon: <Instagram />,
  },
  {
    label: "Connect on LinkedIn",
    url: "https://linkedin.com/company/your-company",
    icon: <LinkedIn />,
  },
  {
    label: "Check our GitHub",
    url: "https://github.com/your-org",
    icon: <GitHub />,
  },
  {
    label: "Visit our website",
    url: "https://your-website.com",
    icon: <Language />,
  },
];

interface HideOnScrollProps {
  children: React.ReactElement;
}

const HideOnScroll: FC<HideOnScrollProps> = ({ children }) => {
  const trigger = useScrollTrigger({
    threshold: 100,
  });

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
};

export const App: FC = () => {
  const [reducedMotion, setReducedMotion] = useState(false);

  const toggleReducedMotion = () => {
    setReducedMotion((prev) => !prev);
  };

  return (
    <ThemeProvider theme={mainTheme}>
      <CssBaseline />
      <HideOnScroll>
        <AppBar
          position="sticky"
          color="default"
          elevation={1}
          sx={{
            backdropFilter: "blur(8px)",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
          }}
        >
          <Toolbar>
            <Box sx={{ flexGrow: 1 }} />
            <IconButton
              onClick={toggleReducedMotion}
              color={reducedMotion ? "primary" : "default"}
              aria-label="Toggle reduced motion"
              title={
                reducedMotion
                  ? "Reduced motion enabled"
                  : "Enable reduced motion"
              }
            >
              <AccessibilityNew />
            </IconButton>
          </Toolbar>
        </AppBar>
      </HideOnScroll>

      <Container maxWidth="sm">
        <Box padding={4}>
          <Stack spacing={4}>
            {/* Header Section */}
            <Box textAlign="center" py={3}>
              <Typography variant="h2" component="h1" gutterBottom>
                GDG ELTE
              </Typography>
              <Typography variant="h5" color="text.secondary">
                Connect with us
              </Typography>
            </Box>

            {/* Social Links Section */}
            <Paper elevation={0} variant="outlined">
              <List>
                {socialLinks.map((link, index) => (
                  <ListItem key={index} disablePadding>
                    <ListItemButton
                      component="a"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        overflow: "hidden",
                        "& .MuiListItemText-primary": reducedMotion
                          ? {}
                          : {
                              animation: `typewriter 2s steps(${link.label.length}) ${index * 0.3}s forwards`,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              width: "0",
                              "@keyframes typewriter": {
                                from: {
                                  width: "0",
                                },
                                to: {
                                  width: "100%",
                                },
                              },
                            },
                      }}
                    >
                      <ListItemText
                        primary={link.label}
                        secondary={link.url}
                        primaryTypographyProps={{
                          variant: "body1",
                          fontWeight: 500,
                        }}
                        secondaryTypographyProps={{
                          variant: "caption",
                          noWrap: true,
                        }}
                      />
                      <ListItemIcon sx={{ minWidth: "auto", ml: 2 }}>
                        {link.icon}
                      </ListItemIcon>
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Stack>
        </Box>
      </Container>
    </ThemeProvider>
  );
};
