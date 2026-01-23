const Navbar = ({
  onServicesClick,
  onAboutClick,
  onSupportClick,
  onBookClick
}) => {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb"
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: "70px"
        }}
      >
        {/* Logo */}
        <h2 style={{ margin: 0, cursor: "pointer" }}>LensBook</h2>

        {/* Navigation */}
        <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
          <button onClick={onServicesClick} style={navBtnStyle}>
            Services
          </button>

          <button onClick={onAboutClick} style={navBtnStyle}>
            About
          </button>

          <button onClick={onSupportClick} style={navBtnStyle}>
            Help & Support
          </button>

          <button onClick={onBookClick} style={navBtnStyle}>
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
};

const navBtnStyle = {
  background: "none",
  border: "none",
  fontSize: "1rem",
  cursor: "pointer",
  color: "#111827"
};

export default Navbar;
