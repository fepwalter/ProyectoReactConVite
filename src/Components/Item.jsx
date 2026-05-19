import styler from './Item.module.css';
import { Link } from 'react-router-dom';

const Item = ({ item }) => {
    return (
        <div className={styler.itemCard}>
            <Link to={`/product/${item.id}`}>
                <img src={item.image} alt={item.title} className={styler.imgStyle} />
                <h2 className={styler.title}>{item.title}</h2>
                <p>{item.description} </p>
                <span className={styler.spanStyle}>${item.price.toFixed(2)}</span>
            </Link>
        </div>
    )
}

export default Item;