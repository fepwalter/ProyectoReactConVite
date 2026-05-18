import InfoCards from "../InfoCards/InfoCards";
import styler from "./Footer.module.css";
import imgPacheco1 from "../../IMG/Pacheco(1).jpg";
import imgLautaro from "../../IMG/Lautaro.jpg";
import imgPacheco2 from "../../IMG/Pacheco(2).jpg";

const Footer = () => {

    const infoCardsData = [
        {
            title: "Carlos Pacheco",
            description: "Director de Marketing",
            img: imgPacheco1
        },
        {
            title: "Lautaro Pomposielo",
            description: "Director de Eventos",
            img: imgLautaro
        },
        {
            title: "Federico Pacheco",
            description: "Director de Ventas",
            img: imgPacheco2
        }
    ];

    return (
        <footer className={styler.footerStyle}>
            <div>
                <h1>Info de la empresa</h1>
            </div>
            <div className={styler.cardStyle}>
                {infoCardsData.map((card, index) => (
                    <InfoCards key={index} {...card} />
                ))}
            </div>
        </footer>
    )
}

export default Footer;