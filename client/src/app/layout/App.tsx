
import { useSelector } from "react-redux";
import { Container } from "@mui/material";

import NavBar from "./NavBar";
import Catalog from "../../features/catalog/Catalog";

import type { RootState } from "../store/store";

function App() {
    const darkMode = useSelector(
        (state: RootState) => state.ui.darkMode
    );

    return (
        <div className={darkMode ? "dark-mode" : "light-mode"}>
            <NavBar />

            <Container maxWidth="xl" sx={{ mt: 14 }}>
                <Catalog />
            </Container>
        </div>
    );
}

export default App;
