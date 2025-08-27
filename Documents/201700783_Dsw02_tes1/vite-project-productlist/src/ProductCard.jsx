import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const { id, image, title, price } = product;

  return (
    <Link to={`/products/${id}`} className="card">
      <img src={image} alt={title} className="card-img" />
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-price">${price.toFixed(2)}</p>
      </div>
    </Link>
  );
}