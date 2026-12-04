
import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Button,
    List,
    ListItem,
    IconButton
} from "@mui/material";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { NavLink } from "react-router-dom";

// Common styles for all navigation links
const navStyles = {
    color: "inherit",
    textDecoration: "none",

    "&:hover": {
        color: "grey.500",
    },

    "&.active": {
        color: "#BAECF9",
    },
};

export default function NavBar() {
    return (
        <AppBar position="fixed">
            <Toolbar
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                {/* Left section */}
                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                    >
                        <ShoppingCartIcon />
                    </IconButton>

                    <Typography
                        variant="h6"
                        component={NavLink}
                        to="/"
                        sx={navStyles}
                    >
                        Re-Store
                    </Typography>
                </Box>

                {/* Middle section */}
                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <List sx={{ display: "flex", flexDirection: "row" }}>
                        {[
                            { title: "Catalog", path: "/catalog" },
                            { title: "About", path: "/about" },
                            { title: "Contact", path: "/contact" },
                        ].map((item) => (
                            <ListItem key={item.title} sx={{ width: "auto" }}>
                                <Typography
                                    component={NavLink}
                                    to={item.path}
                                    sx={navStyles}
                                >
                                    {item.title}
                                </Typography>
                            </ListItem>
                        ))}
                    </List>
                </Box>

                {/* Right section */}
                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Button color="inherit">Login</Button>
                    <Button color="inherit">Register</Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
}


