
import { useState } from "react";
import type { Product } from "../../models/product";
import ProductList from "./ProductList";


export default function Catalog() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
            fetch("https://localhost:5001/api/products")
                .then(response => response.json())
                .then(data => setProducts(data))
            
        }, []);
    
    return (
        <>
            <ProductList products={products} />

            
        </>
    )
}
function useEffect(arg0: () => void, arg1: never[]) {
    throw new Error("Function not implemented.");
}

