import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import styler from './ItemDetails.module.css';
import ButtonAddCart from "./Buttons/ButtonAddCart";
import ButtonBuyNow from "./Buttons/ButtonBuyNow";

const ItemDetails = () => {
    const { id } = useParams();
    const [item, setItem] = useState(null);

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(res => res.json())
            .then(data => setItem(data))
            .catch(err => console.error(err));
    }, [id]);

    if (!item) {
        return <p>Loading...</p>;
    }

    return (
        <div>
            <h1>{item.title}</h1>
            <img className={styler.imgContainer} src={item.image} alt={item.title} />
            <p>{item.description}</p>
            <p>${item.price.toFixed(2)}</p>
            <ButtonAddCart />
            <ButtonBuyNow />
        </div>
    );
}

export default ItemDetails;