
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function ServerError() {
    return (
        <Box sx={{ textAlign: "center", mt: 8 }}>
            <Typography variant="h3" gutterBottom>
                Server Error
            </Typography>

            <Typography sx={{ mb: 3 }}>
                Something went wrong on the server.
                Please try again later.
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
