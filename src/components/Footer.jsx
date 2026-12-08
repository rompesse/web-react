export default function Footer(){
    const currentYear = new Date().getFullYear();
    return (
        <footer className="footer">
            <div className="footer__inner">
                <p className="footer__brand">© {currentYear} Lab 13 by Roman Iskhakov</p>
                <p>Побудовано на Vite + React</p>
            </div>
        </footer>
    )
}

