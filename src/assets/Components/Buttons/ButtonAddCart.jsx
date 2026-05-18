import styler from './ButtonAddCart.module.css'

const ButtonAddCart = () => {
    return (
        <button className={styler.addToCartBtn}>
            Add to Cart
        </button>
    )
}

export default ButtonAddCart;