import { useEffect, useState } from "react";

function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "https://api.freeapi.app/api/v1/public/randomproducts"
      );

      const result = await response.json();

      const products = result.data.data;

      const randomIndex = Math.floor(
        Math.random() * products.length
      );

      setProduct(products[randomIndex]);
    } catch (error) {
      console.log("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      <h1>Random Product</h1>

      <img
        src={product.thumbnail}
        alt={product.title}
        width="250"
      />

      <h2>{product.title}</h2>

      <p>{product.description}</p>

      <h3>₹ {product.price}</h3>

      <button onClick={fetchProduct}>
        Get Another Product
      </button>
    </div>
  );
}

export default App;