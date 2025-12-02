import PublicNavbar from '../../components/PublicNavbar';
import Footer from '../../components/Footer';

export default function Services() {
    return (
        <>
            <PublicNavbar />

            <section className="page-section">
                <h2>Our Services</h2>

                <div className="grid-cards">
                    <div className="card">Website Design</div>
                    <div className="card">System Development</div>
                    <div className="card">Cloud Hosting</div>
                    <div className="card">Domain Registration</div>
                    <div className="card">Cyber Security</div>
                    <div className="card">IT Consultancy</div>
                </div>
            </section>

            <Footer />
        </>
    );
}
