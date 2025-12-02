import { useState } from 'react';
import PublicNavbar from '../../components/PublicNavbar';
import Footer from '../../components/Footer';

export default function Contact() {
    const [form, setForm] = useState({});

    const submit = e => {
        e.preventDefault();
        alert("Message sent successfully!");
    };

    return (
        <>
            <PublicNavbar />

            <section className="page-section">
                <h2>Contact Us</h2>

                <form onSubmit={submit} className="contact-form">
                    <input placeholder="Full Name" onChange={e => setForm({ ...form, name: e.target.value })} />
                    <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
                    <input placeholder="Phone" onChange={e => setForm({ ...form, phone: e.target.value })} />
                    <textarea placeholder="Message"></textarea>
                    <button className="btn-primary">Send Message</button>
                </form>
            </section>

            <Footer />
        </>
    );
}
