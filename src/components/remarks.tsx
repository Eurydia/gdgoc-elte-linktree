import { Box, Typography } from "@mui/material";
import type { FC } from "react";
import { Parallax } from "react-scroll-parallax";

type Props = {
  items: string[];
  reducedMotion?: boolean;
};
export const Remarks: FC<Props> = ({ reducedMotion, items }) => {
  return (
    <Box sx={{ overflow: "hidden" }}>
      {items.map((remark) => (
        <Box
          key={remark}
          sx={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Parallax opacity={[0.4, 1, "easeInOut"]} disabled={reducedMotion}>
            <Typography
              variant="h5"
              color="textSecondary"
              sx={{
                textAlign: "center",
                fontStyle: "italic",
                whiteSpace: "wrap",
                textWrap: "wrap",
                px: 2,
              }}
            >
              {remark}
            </Typography>
          </Parallax>
        </Box>
      ))}
    </Box>
  );
};
