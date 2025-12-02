import PublicNavbar from '../../components/PublicNavbar';
import Footer from '../../components/Footer';

export default function Home() {
    return (
        <>
            <PublicNavbar />
            <section className="hero">
                <h1>Dantechdevs IT Solutions</h1>
                <p>Web • Software • Hosting • Cybersecurity • Networking</p>
                <a href="/contact" className="btn-primary">Get a Quote</a>
            </section>

            <section className="features">
                <div className="card">Web Development</div>
                <div className="card">Software Systems</div>
                <div className="card">Cloud Hosting</div>
                <div className="card">IT Support</div>
            </section>

            <Footer />
        </>
    );
}
