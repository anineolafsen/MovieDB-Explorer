import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface FilterPanelPalette {
    background: string;
    innerBackground: string;
    accordionBackground: string;
    textPrimary: string;
    mutedText: string;
    border: string;
  }

  interface Palette {
    filterPanel: FilterPanelPalette;
  }

  interface PaletteOptions {
    filterPanel?: Partial<FilterPanelPalette>;
  }
}

