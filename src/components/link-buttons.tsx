import { Box, Button, Typography } from "@mui/material";
import type { FC } from "react";
import type { SocialLink } from "../types";

export const SocialLinkButton: FC<SocialLink> = ({
  color,
  icon,
  label,
  url,
}) => {
  return (
    <Button
      disableRipple
      component="a"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      variant="outlined"
      size="large"
      fullWidth
      sx={({ palette, alpha }) => ({
        borderColor: palette.divider,
        backgroundColor: alpha(palette.background.paper, 0.8),
        backdropFilter: "blur(12px)",
        boxShadow: `0 4px 20px ${alpha(palette.common.black, 0.04)}`,
        color: palette.text.primary,
        transition: "all 0.2s ease",
        "&:hover": {
          borderColor: color,
          backgroundColor: alpha(palette.background.paper, 0.95),
          boxShadow: `0 4px 24px ${alpha(
            palette.common.black,
            0.08
          )}, 0 0 0 1px ${alpha(color, 0.12)}`,
          "& .link-icon": {
            color,
          },
        },
      })}
    >
      <Box
        sx={{ display: "flex", alignItems: "center", width: "100%", gap: 2 }}
      >
        <Box
          className="link-icon"
          sx={({ palette }) => ({
            display: "flex",
            alignItems: "center",
            color: palette.text.secondary,
            transition: "color 0.2s ease",
          })}
        >
          {icon}
        </Box>
        <Box sx={{ textAlign: "left", flex: 1, width: "100%" }}>
          <Typography
            variant="body1"
            component="span"
            display="block"
            sx={{ textWrap: "wrap", width: "80%" }}
          >
            {label}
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
            {url?.replace(/^https?:\/\//, "")}
          </Typography>
        </Box>
      </Box>
    </Button>
  );
};
