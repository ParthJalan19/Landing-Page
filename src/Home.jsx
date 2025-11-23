function Home() {
  const heroBikes = [
    {
      id: 1,
      name: "Z1100",
      year: "2026",
      tagline: "SUGOMI AWAKENS",
      image: "/versys1100.jpeg"
    },
    {
      id: 2,
      name: "KX450",
      year: "2025",
      tagline: "MXGP-World-Champion",
      image: "/kx450.jpeg"
    },
    {
      id: 3,
      name: "Ninja ZX-10R",
      year: "2026",
      tagline: "FACE YOURSELF",
      image: "/zx10r.webp"
    },
    {
      id: 4,
      name: "KLX230",
      year: "2026",
      tagline: "GET OUT AND PLAY",
      image: "/klx230.jpeg"
    },
    {
      id: 5,
      name: "Ninja 650",
      year: "2025",
      tagline: "MY25 Ninja 650 RIDE BOLD",
      image: "/ninja650.jpeg"
    },
    {
      id: 6,
      name: "Ninja 500",
      year: "2025",
      tagline: "MAKE YOUR STATEMENT",
      image: "/ninja500.avif"
    },
    {
      id: 7,
      name: "VERSYS 1100",
      year: "2026",
      tagline: "YOUR TICKET TO ADVENTURE",
      image: "/versys1100.jpeg"
    },
    {
      id: 8,
      name: "Z900",
      year: "2026",
      tagline: "THE ULTIMATE NAKED",
      image: "/versys1100.jpeg"
    },
    {
      id: 9,
      name: "ELIMINATOR",
      year: "2025",
      tagline: "JUST RIDE",
      image: "/ninja650.jpeg"
    },
    {
      id: 10,
      name: "Ninja 300",
      year: "2025",
      tagline: "LEGENDARY PERFORMANCE",
      image: "/ninja500.avif"
    }
  ];

  const featuredVehicles = [
    {
      id: 1,
      name: "Z1100 | 2026",
      tagline: "SUGOMI AWAKENS",
      image: "/versys1100.jpeg"
    },
    {
      id: 2,
      name: "KX450 | 2025",
      tagline: "MXGP-World-Champion",
      image: "/kx450.jpeg"
    },
    {
      id: 3,
      name: "Ninja ZX-10R | 2026",
      tagline: "FACE YOURSELF",
      image: "/zx10r.webp"
    },
    {
      id: 4,
      name: "KLX230 | 2026",
      tagline: "GET OUT AND PLAY",
      image: "/klx230.jpeg"
    },
    {
      id: 5,
      name: "Ninja 650 | 2025",
      tagline: "MY25 Ninja 650 RIDE BOLD",
      image: "/ninja650.jpeg"
    },
    {
      id: 6,
      name: "Ninja 500 | 2025",
      tagline: "MAKE YOUR STATEMENT",
      image: "/ninja500.avif"
    }
  ];

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Kawasaki India</h1>
          <p className="hero-subtitle">Let the good times roll</p>
        </div>
        <div className="hero-bikes-scroll">
          <div className="bikes-scroll-container">
            {heroBikes.map((bike) => (
              <div key={bike.id} className="hero-bike-card">
                <div className="hero-bike-image">
                  <img src={bike.image} alt={bike.name} />
                  <div className="hero-bike-badge">New {bike.year}</div>
                </div>
                <div className="hero-bike-info">
                  <h3>{bike.name}</h3>
                  <p>{bike.tagline}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-vehicles">
        <h2>FEATURE VEHICLES</h2>
        <div className="vehicles-grid">
          {featuredVehicles.map((vehicle) => (
            <div key={vehicle.id} className="vehicle-card">
              <div className="vehicle-image">
                <img src={vehicle.image} alt={vehicle.name} />
                <div className="vehicle-badge">New {vehicle.name.split('|')[1]?.trim()}</div>
              </div>
              <div className="vehicle-info">
                <h3>{vehicle.name}</h3>
                <p className="vehicle-tagline">{vehicle.tagline}</p>
                <button className="discover-btn">DISCOVER MORE</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2>About Kawasaki</h2>
        <p>
          Kawasaki Heavy Industries has been manufacturing motorcycles since 1960. 
          With a rich heritage in racing and innovation, Kawasaki continues to push 
          the boundaries of performance and technology in the motorcycle industry.
        </p>
      </section>
    </div>
  );
}

export default Home;

