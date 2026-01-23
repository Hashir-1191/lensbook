const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    "https://images.unsplash.com/photo-1519741497674-611481863552",
    "https://images.unsplash.com/photo-1520857014576-2c4f4c972b57",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://images.unsplash.com/photo-1523438885200-e635ba2c371e",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc"
  ];

  return (
    <section style={{ padding: "100px 0" }}>
      <div className="container">
        <h2 style={{ marginBottom: "40px" }}>Our Work</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px"
          }}
        >
          {images.map((img, index) => (
            <div
              key={index}
              style={{
                overflow: "hidden",
                borderRadius: "16px"
              }}
            >
              <img
                src={img}
                alt="Photography work"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.4s ease"
                }}
                onMouseOver={e =>
                  (e.currentTarget.style.transform = "scale(1.08)")
                }
                onMouseOut={e =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
