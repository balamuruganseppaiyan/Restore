import { Container, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <Container sx={{ mt: 5, textAlign: "center" }}>
            <Typography variant="h3">
                404 - Page Not Found
            </Typography>

            <Button component={Link} to="/" variant="contained" sx={{ mt: 3 }}>
                Go Home
            </Button>
        </Container>
    );
}