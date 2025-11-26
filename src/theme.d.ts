import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    appBar: {
      bg: string;
    };
    socialButton: {
      bg: string;
      hoverBg: string;
      shadow: string;
      hoverShadowBase: string;
    };
  }

  interface PaletteOptions {
    appBar?: {
      bg?: string;
    };
    socialButton?: {
      bg?: string;
      hoverBg?: string;
      shadow?: string;
      hoverShadowBase?: string;
    };
  }
}
