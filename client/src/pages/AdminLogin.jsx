import { motion } from "framer-motion";

const AdminLogin = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f9fafb",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          background: "#ffffff",
          padding: "48px",
          width: "100%",
          maxWidth: "420px",
          borderRadius: "16px",
          boxShadow: "0 30px 80px rgba(0,0,0,0.08)"
        }}
      >
        {/* Brand */}
        <h2 style={{ marginBottom: "8px" }}>LensBook Admin</h2>
        <p style={{ color: "#6b7280", marginBottom: "32px" }}>
          Secure access for studio management
        </p>

        {/* Login form */}
        <form style={{ display: "grid", gap: "16px" }}>
          <input
            type="email"
            placeholder="Admin Email"
            required
          />

          <input
            type="password"
            placeholder="Password"
            required
          />

          <button type="submit" style={{ marginTop: "12px" }}>
            Sign in
          </button>
        </form>

        {/* Footer note */}
        <p
          style={{
            marginTop: "28px",
            fontSize: "0.85rem",
            color: "#9ca3af",
            textAlign: "center"
          }}
        >
          Authorized personnel only
        </p>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
