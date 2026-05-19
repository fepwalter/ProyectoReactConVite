import styler from './InfoCards.module.css';

const InfoCards = ( { name, title, description, img } ) => {
    return (
        <div className={styler.mainStyle}>
            <img src={img} alt={name} className={styler.imgStyle} />
            <h2 className={styler.title}>{title}</h2>
            <p className={styler.description}>{description}</p>
        </div>
    )
}

export default InfoCards;