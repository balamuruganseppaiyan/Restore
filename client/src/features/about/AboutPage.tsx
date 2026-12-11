
import { useState } from "react";

import {
    Alert,
    AlertTitle,
    Button,
    ButtonGroup,
    List,
    ListItem,
    Typography
} from "@mui/material";

import {
    useLazyGet400ErrorQuery,
    useLazyGet401ErrorQuery,
    useLazyGet404ErrorQuery,
    useLazyGet500ErrorQuery,
    useLazyGetValidationErrorQuery
} from "../errors/errorApi";

export default function AboutPage() {
    const [validationErrors, setValidationErrors] = useState<string[]>([]);

    const [trigger400Error] = useLazyGet400ErrorQuery();
    const [trigger401Error] = useLazyGet401ErrorQuery();
    const [trigger404Error] = useLazyGet404ErrorQuery();
    const [trigger500Error] = useLazyGet500ErrorQuery();
    const [triggerValidationError] = useLazyGetValidationErrorQuery();

    const getValidationError = async () => {
        try {
            await triggerValidationError().unwrap();
        } catch (error: unknown) {
            if (
                typeof error === "object" &&
                error !== null &&
                "data" in error
            ) {
                const data = error.data;

                if (
                    typeof data === "object" &&
                    data !== null &&
                    "message" in data &&
                    typeof data.message === "string"
                ) {
                    const errorArray = data.message.split(", ");
                    setValidationErrors(errorArray);
                }
            }
        }
    };

    return (
        <>
            <Typography variant="h4" gutterBottom>
                About
            </Typography>

            <ButtonGroup variant="contained">
                <Button onClick={() => trigger400Error()}>
                    Test 400 Error
                </Button>

                <Button onClick={() => trigger401Error()}>
                    Test 401 Error
                </Button>

                <Button onClick={() => trigger404Error()}>
                    Test 404 Error
                </Button>

                <Button onClick={() => trigger500Error()}>
                    Test 500 Error
                </Button>

                <Button onClick={getValidationError}>
                    Test Validation Error
                </Button>
            </ButtonGroup>

            {validationErrors.length > 0 && (
                <Alert severity="error" sx={{ mt: 3 }}>
                    <AlertTitle>Validation Errors</AlertTitle>

                    <List>
                        {validationErrors.map((error, index) => (
                            <ListItem key={`${error}-${index}`}>
                                {error}
                            </ListItem>
                        ))}
                    </List>
                </Alert>
            )}
        </>
    );
}
