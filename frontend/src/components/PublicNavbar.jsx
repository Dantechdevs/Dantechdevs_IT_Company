export default function PublicNavbar() {
    return (
        <nav className="public-nav">
            <h2>Dantechdevs</h2>

            <div className="nav-links">
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/services">Services</a>
                <a href="/portfolio">Portfolio</a>
                <a href="/contact">Contact</a>
                <a href="/login" className="btn-primary">Client Portal</a>
            </div>
        </nav>
    );
}
