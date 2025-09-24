"use client";

import { useState, ReactNode } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Link from "next/link";

interface LayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  const [darkMode, setDarkMode] = useState(false);

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
    },
  });

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <html lang="en">
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {/* AppBar / Navbar */}
          <AppBar position="static">
            <Toolbar sx={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
              <Typography variant="h6">Company Explorer</Typography>

              {/* Navigation Links */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <Button color="inherit" component={Link} href="/companies">
                  All Companies
                </Button>
                <Button color="inherit" component={Link} href="/companies/count">
                  Total Companies
                </Button>
                <Button color="inherit" component={Link} href="/companies/top-paid">
                  Top Paid
                </Button>
                <Button color="inherit" component={Link} href="/companies/by-skill/DSA">
                  By Skill
                </Button>
                <Button color="inherit" component={Link} href="/companies/by-location/Hyderabad">
                  By Location
                </Button>
                <Button color="inherit" component={Link} href="/companies/headcount-range">
                  By Headcount
                </Button>
                <Button color="inherit" component={Link} href="/companies/benefit/Insurance">
                  By Benefit
                </Button>
              </div>

              {/* Dark/Light mode toggle */}
              <IconButton color="inherit" onClick={toggleDarkMode}>
                {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
              </IconButton>
            </Toolbar>
          </AppBar>

          {/* Page content */}
          <Container sx={{ mt: 4, mb: 4 }}>{children}</Container>
        </ThemeProvider>
      </body>
    </html>
  );
}
