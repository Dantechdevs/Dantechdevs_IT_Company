import PublicNavbar from '../../components/PublicNavbar';
import Footer from '../../components/Footer';

export default function Portfolio() {
    return (
        <>
            <PublicNavbar />

            <section className="page-section">
                <h2>Our Work</h2>

                <div className="grid-cards">
                    <div className="card">School Management System</div>
                    <div className="card">HR System</div>
                    <div className="card">WiFi Billing System</div>
                    <div className="card">E-Commerce System</div>
                </div>
            </section>

            <Footer />
        </>
    );
}
