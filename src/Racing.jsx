function Racing() {
  const racingNews = [
    {
      id: 1,
      title: "KX450 | 2025 MXGP World Champion",
      date: "2025",
      description: "Kawasaki celebrates another championship victory in the MXGP World Championship",
      image: "/kx450.jpeg"
    },
    {
      id: 2,
      title: "WorldSBK Championship",
      date: "2025",
      description: "Kawasaki Ninja ZX-10R continues to dominate the World Superbike Championship",
      image: "/zx10r.webp"
    },
    {
      id: 3,
      title: "MotoGP Heritage",
      date: "2024",
      description: "Celebrating Kawasaki's rich heritage in MotoGP racing",
      image: "/zx10r.webp"
    }
  ];

  const racingSeries = [
    "World Superbike Championship",
    "MXGP World Championship",
    "MotoGP",
    "AMA Supercross",
    "Endurance World Championship"
  ];

  return (
    <div className="racing-container">
      <div className="page-header">
        <h1>RACING</h1>
        <p>Kawasaki's legacy of racing excellence and championship victories</p>
      </div>

      <section className="racing-hero">
        <div className="hero-content">
          <h2>Race-Inspired Performance</h2>
          <p>
            Every Kawasaki motorcycle benefits from our racing heritage. 
            Technology developed on the track makes its way to production models, 
            giving you championship-winning performance.
          </p>
        </div>
      </section>

      <section className="racing-news">
        <h2>Latest Racing News</h2>
        <div className="news-grid">
          {racingNews.map((news) => (
            <div key={news.id} className="news-card">
              <img src={news.image} alt={news.title} />
              <div className="news-content">
                <span className="news-date">{news.date}</span>
                <h3>{news.title}</h3>
                <p>{news.description}</p>
                <button className="read-more-btn">Read More</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="racing-series">
        <h2>Racing Series</h2>
        <div className="series-list">
          {racingSeries.map((series, index) => (
            <div key={index} className="series-item">
              <h4>{series}</h4>
              <p>Kawasaki competes at the highest level in {series}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="racing-heritage">
        <h2>Racing Heritage</h2>
        <p>
          Since 1960, Kawasaki has been pushing the limits of motorcycle performance. 
          Our racing success has resulted in numerous championships and innovations 
          that have shaped the motorcycle industry.
        </p>
        <div className="heritage-stats">
          <div className="stat">
            <h3>60+</h3>
            <p>Years of Racing</p>
          </div>
          <div className="stat">
            <h3>100+</h3>
            <p>Championship Titles</p>
          </div>
          <div className="stat">
            <h3>500+</h3>
            <p>Race Victories</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Racing;

