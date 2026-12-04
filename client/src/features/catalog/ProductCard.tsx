
import {
    Card,
    CardMedia,
    CardContent,
    CardActions,
    Typography,
    Button
} from "@mui/material";

import { Link } from "react-router-dom";
import type { Product } from "../../app/models/Products";

type Props = {
    product: Product;
};

export default function ProductCard({ product }: Props) {
    return (
        <Card sx={{ width: 280 }}>
            <CardMedia
                component="img"
                height="240"
                image={product.pictureUrl}
                alt={product.name}
            />

            <CardContent>
                <Typography variant="h6">
                    {product.name}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                    ${(product.price / 100).toFixed(2)}
                </Typography>
            </CardContent>

            <CardActions>
                <Button size="small">
                    Add to cart
                </Button>

                <Button
                    component={Link}
                    to={`/catalog/${product.id}`}
                    size="small"
                >
                    View
                </Button>
            </CardActions>
        </Card>
    );
}
