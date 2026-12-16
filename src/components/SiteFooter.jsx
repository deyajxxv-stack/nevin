export default function SiteFooter() {
    return (
        <footer>
            <a className="brand" href="#home">
                N<span>V</span>N<sup>®</sup>
            </a>
            <span>DESIGNED WITH INTENTION. BUILT TO EVOLVE.</span>
            <span>
                © <b>{new Date().getFullYear()}</b> NEVIN GARCENIEGO
            </span>
            <a href="#home">BACK TO TOP ↑</a>
        </footer>
    );
}
