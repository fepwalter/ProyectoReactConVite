import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import styler from './Layout.module.css';

const Layout = ({ children }) => {
    return (
        <div className={styler.mainContainerStyle}>
            <Header />
            <main>
                {children}
            </main>
            <Footer />
        </div>
    )
}

export default Layout;