function News() {
  const newsItems = [
    {
      id: 1,
      title: "Kawasaki Launches Z1100 | 2026",
      date: "January 15, 2026",
      category: "Product Launch",
      description: "The all-new Z1100 brings SUGOMI design philosophy to the next level with enhanced performance and aggressive styling.",
      image: "/versys1100.jpeg"
    },
    {
      id: 2,
      title: "New VERSYS-X 300 | 2026 Available Now",
      date: "January 10, 2026",
      category: "Product Launch",
      description: "The versatile adventure bike is now available at authorized Kawasaki dealers across India.",
      image: "/versys1100.jpeg"
    },
    {
      id: 3,
      title: "Kawasaki Racing Team Wins MXGP Championship",
      date: "December 20, 2025",
      category: "Racing",
      description: "Kawasaki celebrates another successful season with the MXGP World Championship victory.",
      image: "/kx450.jpeg"
    },
    {
      id: 4,
      title: "K-Care Extended Warranty Program",
      date: "December 15, 2025",
      category: "Service",
      description: "New extended warranty and service packages now available for all Kawasaki motorcycles.",
      image: "/versys1100.jpeg"
    },
    {
      id: 5,
      title: "Kawasaki Green Academy Opens in Mumbai",
      date: "December 1, 2025",
      category: "Events",
      description: "New training facility opens to provide advanced riding skills and safety training.",
      image: "/klx230.jpeg"
    },
    {
      id: 6,
      title: "Ninja 500 | 2025 Now Available",
      date: "November 25, 2025",
      category: "Product Launch",
      description: "The new Ninja 500 combines aggressive styling with accessible performance for riders of all levels.",
      image: "/ninja500.avif"
    }
  ];

  return (
    <div className="news-container">
      <div className="page-header">
        <h1>NEWS</h1>
        <p>Stay updated with the latest from Kawasaki India</p>
      </div>

      <div className="news-filter">
        <button className="filter-btn active">All News</button>
        <button className="filter-btn">Product Launch</button>
        <button className="filter-btn">Racing</button>
        <button className="filter-btn">Service</button>
        <button className="filter-btn">Events</button>
      </div>

      <div className="news-grid">
        {newsItems.map((item) => (
          <article key={item.id} className="news-article">
            <div className="news-image">
              <img src={item.image} alt={item.title} />
              <span className="news-category">{item.category}</span>
            </div>
            <div className="news-content">
              <span className="news-date">{item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button className="read-more-btn">Read More →</button>
            </div>
          </article>
        ))}
      </div>

      <section className="newsletter">
        <h2>Stay Connected</h2>
        <p>Subscribe to our newsletter to receive the latest news and updates</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email address" />
          <button className="primary-btn">Subscribe</button>
        </div>
      </section>
    </div>
  );
}

export default News;

