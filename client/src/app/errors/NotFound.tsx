
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <Box sx={{ textAlign: "center", mt: 8 }}>
            <Typography variant="h3" gutterBottom>
                404 - Page Not Found
            </Typography>

            <Typography sx={{ mb: 3 }}>
                Sorry, the page you are looking for does not exist.
            </Typography>

            <Button
                component={Link}
                to="/"
                variant="contained"
            >
                Go to Home
            </Button>
        </Box>
    );
}
