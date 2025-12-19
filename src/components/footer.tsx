import { Box, Typography } from "@mui/material";
import type { FC } from "react";

export const Footer: FC = () => {
  return (
    <Box
      component="footer"
      sx={({ palette, alpha }) => ({
        py: 4,
        textAlign: "center",
        borderTop: "1px solid",
        borderColor: palette.divider,
        backdropFilter: "blur(16px)",
        backgroundColor: alpha(palette.background.default, 0.85),
      })}
    >
      <Typography
        variant="caption"
        color="textSecondary"
        sx={{ textWrap: "wrap" }}
      >
        By GDGoC ELTE
      </Typography>
    </Box>
  );
};
