import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";


export default function ProductList() {
    const [products, setProducts] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)


    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true)
                const response = await fetch("https://fakestoreapi.com/products")
                   if (!response.ok) throw new error("failed to fetch products")
                const data = await response.json()
                setProducts(data)
                setError(null)

            }
            catch (error) {
                setError(message.error)
            }
            finally {
                setLoading(false)
            }

        };
        fetchProducts();
    }, []);


if (loading) return <p className="status">Loading products…</p>;
if (error) return <p className="status error">{error}</p>;

return (
    <div className="grid">
        {products.map((p) => (
            <ProductCard key={p.id} product={p} />
        ))}
    </div>
);
}


