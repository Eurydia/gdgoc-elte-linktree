import { Stack } from "@mui/material";
import type { FC } from "react";
import { Typewriter } from "./typewriter";

type Props = {
  reducedMotion?: boolean;
};
export const Hero: FC<Props> = ({ reducedMotion }) => {
  return (
    <Stack spacing={1}>
      <Typewriter
        label={"GDGoC ELTE"}
        reducedMotion={reducedMotion}
        slot={{
          typography: {
            textAlign: "center",
            variant: "h1",
            component: "h1",
            sx: {
              fontSize: { xs: "2.5rem", sm: "3.5rem" },
              mb: 2,
              minHeight: { xs: "3rem", sm: "4rem" },
            },
          },
        }}
      />
    </Stack>
  );
};
