const Hero = () => {
  return (
    <section style={{
      height: "80vh",
      display: "flex",
      alignItems: "center"
    }}>
      <div className="container">
        <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>
          Capture Your Moments,<br />Beautifully.
        </h1>
        <p style={{ maxWidth: "500px", marginBottom: "30px" }}>
          Premium wedding and event photography with professional teams and cinematic storytelling.
        </p>
        <button>Book Your Date</button>
      </div>
    </section>
  );
};

export default Hero;
