import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Button,
    IconButton
} from "@mui/material";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleDarkMode } from "../store/uiSlice";

export default function NavBar() {

    const dispatch = useAppDispatch();

    const darkMode = useAppSelector(
        (state) => state.ui.darkMode
    );

    const handleDarkMode = () => {
        dispatch(toggleDarkMode());
    };

    return (
        <AppBar position="fixed">
            <Toolbar>

                <Typography
                    variant="h6"
                    component="div"
                    sx={{ flexGrow: 1, fontWeight: "bold" }}
                >
                    RE-STORE
                </Typography>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2
                    }}
                >
                    <Button color="inherit">
                        Home
                    </Button>

                    <Button color="inherit">
                        Catalog
                    </Button>

                    <Button color="inherit">
                        About
                    </Button>

                    <IconButton color="inherit">
                        <ShoppingCartIcon />
                    </IconButton>

                    <IconButton
                        color="inherit"
                        onClick={handleDarkMode}
                    >
                        {darkMode ? (
                            <LightModeIcon />
                        ) : (
                            <DarkModeIcon />
                        )}
                    </IconButton>

                </Box>
            </Toolbar>
        </AppBar>
    );
}
