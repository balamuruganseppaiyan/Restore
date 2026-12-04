
import { useState } from "react";

import {
    Box,
    Container,
    ThemeProvider,
    CssBaseline,
    createTheme
} from "@mui/material";

import NavBar from "./NavBar";
import { Outlet } from "@mui/icons-material";

function App() {

    const [darkmode, setDarkmode] = useState(false);

    const palletetype = darkmode ? "dark" : "light";

    const theme = createTheme({
        palette: {
            mode: palletetype,
            background: {
                default: palletetype === "light"
                    ? "#eaeaea"
                    : "#121212"
            }
        }
    });

    const toggleDarkMode = () => {
        setDarkmode(!darkmode);
    }

    
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />

            <NavBar toggleDarkMode={toggleDarkMode} darkmode={darkmode} />

            <Box
                sx={{
                    minHeight: "100vh",
                    background: darkmode
                        ? "radial-gradient(circle, #1e3aba, #111b27)"
                        : "radial-gradient(circle, #baecf9, #f0f9ff)",
                    py: 6
                }}
            >
                <Container maxWidth="xl" sx={{ mt: 8 }}>
                    <Outlet />
                </Container>
            </Box>
        </ThemeProvider>
    );
}

export default App;


