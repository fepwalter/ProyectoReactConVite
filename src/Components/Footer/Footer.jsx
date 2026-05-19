import InfoCards from "../InfoCards/InfoCards";
import styler from "./Footer.module.css";
import { useEffect, useState } from "react";

const Footer = () => {
    const [ empleados, setEmpleados ] = useState([]);

    useEffect(() => {
        fetch('Empleados.json')
            .then((response) => response.json())
            .then((data) => setEmpleados(data))
            .catch((error) => console.error('Error al cargar los empleados:', error));
    }, []);

    return (
        <footer className={styler.footerStyle}>
            <div>
                <h1>Info de la empresa</h1>
            </div>
            <div className={styler.cardStyle}>
                {empleados.map((emp) => (
                    <InfoCards key={emp.id} {...emp} />
                ))}
            </div>
        </footer>
    )
}

export default Footer;