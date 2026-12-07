
import {
    Card,
    CardContent,
    CardMedia,
    Typography,
    Button,
    CardActions
} from "@mui/material";

import type { Product } from "../../app/models/Products";

type Props = {
    product: Product;
};

export default function ProductCard({ product }: Props) {

    if (!product) {
        return null;
    }

    // Get image filename from API product data
    const imageName = product.pictureUrl?.split("/").pop();

    // Load image from React public folder
    const imageUrl = `/images/products/${imageName}`;

    return (
        <Card
            sx={{
                width: 280,
                borderRadius: 2,
                boxShadow: 3
            }}
        >
            <CardMedia
                component="img"
                image={imageUrl}
                alt={product.name}
                sx={{
                    height: 220,
                    objectFit: "contain",
                    p: 2,
                    backgroundColor: "#fff"
                }}
            />

            <CardContent>
                <Typography variant="h6">
                    {product.name}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                    {product.brand} - {product.type}
                </Typography>

                <Typography
                    variant="h6"
                    color="primary"
                    sx={{ mt: 1 }}
                >
                    ${(product.price / 100).toFixed(2)}
                </Typography>
            </CardContent>

            <CardActions>
                <Button variant="contained" size="small">
                    Add to cart
                </Button>

                <Button size="small">
                    View
                </Button>
            </CardActions>
        </Card>
    );
}
