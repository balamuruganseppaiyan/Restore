import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../app/store/store";

import { increment, decrement, reset } from "./counterReducer";

import { Button, Typography, Box } from "@mui/material";

export default function ContactPage() {

    const data = useSelector((state: RootState) => state.counter.data);

    const dispatch = useDispatch<AppDispatch>();

    return (
        <Box sx={{ textAlign: "center", mt: 5 }}>

            <Typography variant="h3">
                Contact Page
            </Typography>

            <Typography variant="h4">
                Counter: {data}
            </Typography>

            <Button onClick={() => dispatch(increment())}>
                Increment
            </Button>

            <Button onClick={() => dispatch(decrement())}>
                Decrement
            </Button>

            <Button onClick={() => dispatch(reset())}>
                Reset
            </Button>

        </Box>
    );
}