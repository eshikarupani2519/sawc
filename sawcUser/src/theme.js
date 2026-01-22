import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "rgb(255, 255, 255)" },  
    secondary: { main: "#f6f1ff" },
  },
  typography: {
    h1: { fontSize: "2rem", fontWeight: 700 },
    fontFamily:"Poppins"
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
    },
  },
});

export default theme;
