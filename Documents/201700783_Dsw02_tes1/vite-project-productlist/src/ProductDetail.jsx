import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";


export default function ProductDetail() {
  const { id } = useParams(); 
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`); 
        if (!res.ok) throw new Error("Failed to fetch product");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading product...</p>;
  if (error)   return <p style={{color:"red"}}>{error}</p>;
  if (!product) return null;

  return (
    <div>
      <Link to="/"> Back to Products</Link>
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} style={{maxWidth:"300px"}} />
      <p><strong>Price:</strong> ${product.price.toFixed(2)}</p>
      <p><strong>Category:</strong> {product.category}</p>
      <p>{product.description}</p>
    </div>
    
  );
}