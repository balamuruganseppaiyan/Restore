
import {
    Grid2,
    Typography,
    Divider,
    TableContainer,
    Table,
    TableBody,
    TableRow,
    TableCell,
    Paper
} from "@mui/material";

import { useParams } from "react-router-dom";
import { useFetchProductDetailsQuery } from "../catalog/catalogApi";

export default function ProductDetails() {

    // Get product ID from URL
    const { id } = useParams();

    // Fetch individual product
    const {
        data: product,
        isLoading
    } = useFetchProductDetailsQuery(id ? +id : 0);

    // Loading condition
    if (!product || isLoading) {
        return <div>Loading...</div>;
    }

    // Product information
    const productDetails = [
        { label: "Name", value: product.name },
        { label: "Description", value: product.description },
        { label: "Type", value: product.type },
        { label: "Brand", value: product.brand },
        { label: "Quantity in stock", value: product.quantityInStock }
    ];

    return (
        <Grid2 container spacing={6} maxWidth="lg" sx={{ mx: "auto" }}>

            {/* Product Image */}
            <Grid2 size={6}>
                <img
                    src={product.pictureUrl}
                    alt={product.name}
                    style={{ width: "100%" }}
                />
            </Grid2>

            {/* Product Details */}
            <Grid2 size={6}>

                <Typography variant="h3">
                    {product.name}
                </Typography>

                <Divider sx={{ mb: 2 }} />

                <Typography variant="h4" color="secondary">
                    ${(product.price / 100).toFixed(2)}
                </Typography>

                <TableContainer component={Paper}>
                    <Table sx={{
                        "& td": {
                            fontSize: "1rem"
                        }
                    }}>

                        <TableBody>

                            {productDetails.map((detail, index) => (
                                <TableRow key={index}>
                                    <TableCell>
                                        {detail.label}
                                    </TableCell>

                                    <TableCell>
                                        {detail.value}
                                    </TableCell>
                                </TableRow>
                            ))}

                        </TableBody>
                    </Table>
                </TableContainer>

            </Grid2>

        </Grid2>
    );
}
