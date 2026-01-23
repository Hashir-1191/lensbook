import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Gallery from "./components/Gallery";
import AdminLogin from "./pages/AdminLogin";

/* ---------- HERO WITH BOOKING ---------- */
const Hero = ({ services, formData, handleChange, handleSubmit }) => {
  return (
    <section
      style={{
        minHeight: "90vh",
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        padding: "120px 0 80px"
      }}
    >
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: "80px",
          alignItems: "center"
        }}
      >
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <p style={{ letterSpacing: "2px", fontSize: "0.85rem", color: "#6b7280" }}>
            WEDDINGS · EVENTS · CINEMA
          </p>

          <h1 style={{ fontSize: "3.2rem", lineHeight: "1.2", margin: "20px 0" }}>
            We don’t just photograph moments,
            <br />
            <span style={{ fontWeight: 300 }}>we preserve emotions.</span>
          </h1>

          <p style={{ maxWidth: "520px", color: "#4b5563", fontSize: "1.05rem", lineHeight: "1.8" }}>
            Premium wedding and event photography crafted with cinematic storytelling,
            trusted by couples who value timeless memories.
          </p>

          <div style={{ marginTop: "30px", display: "flex", gap: "15px" }}>
            <button>Book Your Date</button>
            <span style={{ color: "#6b7280", fontSize: "0.95rem" }}>
              ⭐⭐⭐⭐⭐ Trusted by 500+ couples
            </span>
          </div>
        </motion.div>

        {/* RIGHT — BOOKING */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          style={{
            background: "#ffffff",
            padding: "40px",
            borderRadius: "18px",
            boxShadow: "0 30px 80px rgba(0,0,0,0.08)"
          }}
        >
          <h3 style={{ marginBottom: "20px" }}>Let’s Plan Your Story</h3>

          <form onSubmit={handleSubmit} style={{ display: "grid", gap: "14px" }}>
            <input name="clientName" placeholder="Your Name" value={formData.clientName} onChange={handleChange} required />
            <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
            <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />

            <select name="service" value={formData.service} onChange={handleChange} required>
              <option value="">Select Experience</option>
              {services.map(s => (
                <option key={s._id} value={s._id}>{s.name}</option>
              ))}
            </select>

            <input type="date" name="eventDate" value={formData.eventDate} onChange={handleChange} required />
            <button type="submit">Submit Enquiry</button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

/* ---------- TRUST BAR ---------- */
const TrustBar = () => (
  <div style={{ background: "#ffffff", borderBottom: "1px solid #e5e7eb" }}>
    <div className="container" style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: "20px",
      padding: "24px 0",
      textAlign: "center"
    }}>
      {[
        ["⭐ 4.9 / 5", "Client Ratings"],
        ["500+ Couples", "Trusted Nationwide"],
        ["7+ Years", "Industry Experience"],
        ["Cinematic Teams", "Wedding • Events • Films"]
      ].map(([title, text], i) => (
        <div key={i}>
          <strong style={{ fontSize: "1.2rem" }}>{title}</strong>
          <p style={{ marginTop: "6px", fontSize: "0.9rem", color: "#6b7280" }}>{text}</p>
        </div>
      ))}
    </div>
  </div>
);

/* ---------- FOOTER ---------- */
const Footer = () => (
  <footer style={{ background: "#f9fafb", padding: "100px 0 40px", borderTop: "1px solid #e5e7eb" }}>
    <div className="container" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "60px" }}>
      <div>
        <h3>LensBook</h3>
        <p style={{ color: "#4b5563" }}>
          Premium wedding & event photography since 2017.
        </p>
        <p style={{ marginTop: "20px", color: "#6b7280" }}>
          © {new Date().getFullYear()} LensBook
        </p>
      </div>
      <div>
        <h4>Explore</h4>
        <p>Services</p>
        <p>Gallery</p>
        <p>Book</p>
      </div>
      <div>
        <h4>Contact</h4>
        <p>+91 98765 43210</p>
        <p>hello@lensbook.com</p>
        <p>Mumbai, India</p>
      </div>
      <div>
        <h4>Follow</h4>
        <p>Instagram</p>
        <p>YouTube</p>
        <p>Google Reviews</p>
      </div>
    </div>
  </footer>
);

/* ---------- PUBLIC SITE ---------- */
const PublicSite = () => {
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({
    clientName: "",
    phone: "",
    email: "",
    service: "",
    eventDate: ""
  });

  const servicesRef = useRef(null);
  const supportRef = useRef(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/services").then(res => {
      setServices(res.data.filter(s => s.maxBookingsPerDay > 1));
    });
  }, []);

  const handleChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/bookings", formData);
  };

  return (
    <>
      <Navbar
        onServicesClick={() => servicesRef.current?.scrollIntoView({ behavior: "smooth" })}
        onBookClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      />

      <Hero services={services} formData={formData} handleChange={handleChange} handleSubmit={handleSubmit} />
      <TrustBar />
      <Gallery />

      <div ref={supportRef} style={{ padding: "100px 0" }}>
        <h2 style={{ textAlign: "center" }}>Help & Support</h2>
        <p style={{ textAlign: "center" }}>📞 +91 98765 43210</p>
      </div>

      <Footer />
    </>
  );
};

/* ---------- APP ---------- */
function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicSite />} />
      <Route path="/admin/login" element={<AdminLogin />} />
    </Routes>
  );
}

export default App;
