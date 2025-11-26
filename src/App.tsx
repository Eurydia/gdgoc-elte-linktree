import {
  Box,
  Container,
  CssBaseline,
  Stack,
  ThemeProvider,
  Typography,
} from "@mui/material";
import type { FC } from "react";
import { MainTheme as mainTheme } from "./theme";

export const App: FC = () => {
  return (
    <ThemeProvider theme={mainTheme}>
      <CssBaseline />
      <Container maxWidth="md">
        <Box padding={4}>
          <Stack>
            <Typography variant="h1">GDG's ELTE Linktree</Typography>
          </Stack>
        </Box>
      </Container>
    </ThemeProvider>
  );
};
