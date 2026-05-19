import Item from "./Item";
import styler from './ItemList.module.css';

const ItemList = ({ products }) => {
    return (
        <div className={styler.containerList}>
            {products.map((product) => (
                <Item key={product.id} item={product} />
            ))}
        </div>
    )
}

export default ItemList;