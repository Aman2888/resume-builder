export const classic = {
  name: "Classic",
  layout: "left-aligned",
  palette: {
    primary: "#2c3e50",
    secondary: "#34495e",
    background: "#ecf0f1",
    paper: "#ffffff",
    text: "#2c3e50",
    accent: "#e74c3c",
    border: "#bdc3c7"
  },
  typography: {
    fontFamily: "'Georgia', serif",
    name: { size: "3rem", weight: 400, align: "left" },
    title: { size: "1.2rem", weight: 400, align: "left" },
    section: { size: "1.3rem", weight: 400, align: "left", color: "#2c3e50", underline: true },
    body: { size: "1rem", lineHeight: 1.7 },
    small: { size: "0.9rem", color: "#7f8c8d" }
  },
  spacing: { section: 3, item: 1.5 },
  border: { style: "none", width: 0, radius: 0 },
  chip: { variant: "filled", color: "secondary" }
};