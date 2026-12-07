
import { useFetchProductsQuery } from "./catalogApi";
import ProductList from "./ProductList";

export default function Catalog() {

    const { data, isLoading, error } = useFetchProductsQuery();

    if (isLoading) return <h3>Loading products...</h3>;

    if (error) return <h3>Error loading products</h3>;

    return (
        <ProductList products={data ?? []} />
    );
}
