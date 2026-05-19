import ItemList from "./ItemList";
import { useEffect, useState } from "react";

const ItemListContainer = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => response.json())
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error fetching products:', error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div>Loading products from fakestoreapi.com...</div>;
    }

    return (
        <div>
            <ItemList products={products} />
        </div>
    )
}

export default ItemListContainer;