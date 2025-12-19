import { Animation } from "@mui/icons-material";
import { AppBar, Box, Button, Stack, Toolbar, Typography } from "@mui/material";
import type { FC } from "react";

type Props = {
  reducedMotion: boolean;
  isPending: boolean;
  onMotionToggle: () => unknown;
};
export const Header: FC<Props> = ({
  isPending,
  onMotionToggle,
  reducedMotion,
}) => {
  return (
    <AppBar
      position="static"
      color="transparent"
      elevation={0}
      sx={({ palette, alpha }) => ({
        backgroundColor: alpha(palette.background.default, 0.85),
        borderBottom: "1px solid",
        borderColor: palette.divider,
      })}
    >
      <Toolbar>
        <Box sx={{ flexGrow: 1 }} />
        <Stack direction="row" spacing={1}>
          <Button
            onClick={onMotionToggle}
            color={reducedMotion ? "inherit" : "primary"}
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
  );
};
