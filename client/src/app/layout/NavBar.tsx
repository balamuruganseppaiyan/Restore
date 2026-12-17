import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Button,
    IconButton,
    Badge
} from "@mui/material";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { Link } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleDarkMode } from "../store/uiSlice";
import { useFetchBasketQuery } from "../../features/basket/basketApi";

export default function NavBar() {

    const { data: basket } = useFetchBasketQuery();
    const dispatch = useAppDispatch();

    const darkMode = useAppSelector(
        (state) => state.ui.darkMode
    );

    const itemCount =
        basket?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;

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

                    <IconButton
                        component={Link}
                        to="/basket"
                        size="large"
                        color="inherit"
                    >
                        <Badge badgeContent={itemCount} color="secondary">
                            <ShoppingCartIcon />
                        </Badge>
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
