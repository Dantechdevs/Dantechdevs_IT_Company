import PublicNavbar from '../../components/PublicNavbar';
import Footer from '../../components/Footer';

export default function About() {
    return (
        <>
            <PublicNavbar />

            <section className="page-section">
                <h2>About Dantechdevs</h2>
                <p>
                    Dantechdevs Developers is a professional IT company specializing in
                    Web Development, Software Engineering, Networking, Hosting, and Cyber Security.
                </p>
                <p>
                    We build secure, scalable, and high-performance digital solutions across Africa.
                </p>
            </section>

            <Footer />
        </>
    );
}
