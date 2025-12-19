import { Box, Stack, Typography } from "@mui/material";
import type { FC } from "react";
import type { SocialLink } from "../types";
import { SocialLinkButton } from "./link-buttons";

type Props = {
  label: string;
  items: SocialLink[];
};
export const LinkSection: FC<Props> = ({ items, label }) => {
  return (
    <>
      {items.length > 0 && (
        <>
          <Box textAlign="center">
            <Typography
              variant="h5"
              color="textSecondary"
              sx={{ opacity: 0.8 }}
            >
              {label}
            </Typography>
          </Box>
          <Stack spacing={2}>
            {items.map((link, i) => (
              <SocialLinkButton key={i} {...link} />
            ))}
          </Stack>
        </>
      )}
    </>
  );
};
