import { Typography, type TypographyProps } from "@mui/material";
import type { FC } from "react";
import { TypeAnimation } from "react-type-animation";

type Props = {
  reducedMotion?: boolean;
  label: string;
  slot?: { typography?: TypographyProps };
};
export const Typewriter: FC<Props> = ({ label, reducedMotion, slot }) => {
  return (
    <Typography {...(slot?.typography ?? {})}>
      {reducedMotion ? (
        label
      ) : (
        <TypeAnimation
          cursor
          sequence={[label, 2500]}
          wrapper="span"
          repeat={0}
          speed={50}
        />
      )}
    </Typography>
  );
};
