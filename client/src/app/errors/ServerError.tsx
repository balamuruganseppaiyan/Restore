

import { Container, Paper, Typography, Divider } from "@mui/material";
import { useLocation } from "react-router";

interface ServerErrorData {
    title?: string;
    detail?: string;
    status?: number;
}

export default function ServerError() {
    const location = useLocation();

    const state = location.state as {
        error?: ServerErrorData;
    } | null;

    const error = state?.error;

    return (
        <Container component={Paper} sx={{ p: 4 }}>
            {error ? (
                <>
                    <Typography
                        gutterBottom
                        variant="h3"
                        sx={{ px: 4, pt: 2 }}
                        color="secondary"
                    >
                        {error.title}
                    </Typography>

                    <Divider />

                    <Typography variant="body1" sx={{ p: 4 }}>
                        {error.detail}
                    </Typography>
                </>
            ) : (
                <Typography variant="h5" gutterBottom>
                    Server Error
                </Typography>
            )}
        </Container>
    );
}
