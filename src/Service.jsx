function Service() {
  const services = [
    {
      id: 1,
      title: "Regular Maintenance",
      description: "Keep your Kawasaki running at peak performance with our comprehensive maintenance services",
      items: ["Oil Change", "Chain Lubrication", "Brake Inspection", "Tire Check"]
    },
    {
      id: 2,
      title: "Warranty Service",
      description: "Authorized warranty service for all Kawasaki motorcycles",
      items: ["Warranty Claims", "Recall Services", "Factory Updates", "Technical Support"]
    },
    {
      id: 3,
      title: "Repair Services",
      description: "Expert repair services by certified Kawasaki technicians",
      items: ["Engine Repair", "Electrical Issues", "Body Work", "Suspension Service"]
    },
    {
      id: 4,
      title: "K-Care Program",
      description: "Extended care program for your peace of mind",
      items: ["Extended Warranty", "Roadside Assistance", "Annual Service Packages", "Priority Service"]
    }
  ];

  return (
    <div className="service-container">
      <div className="page-header">
        <h1>SERVICE</h1>
        <p>Professional service and support for your Kawasaki motorcycle</p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div key={service.id} className="service-card">
            <h3>{service.title}</h3>
            <p className="service-description">{service.description}</p>
            <ul className="service-items">
              {service.items.map((item, index) => (
                <li key={index}>✓ {item}</li>
              ))}
            </ul>
            <button className="primary-btn">Learn More</button>
          </div>
        ))}
      </div>

      <section className="service-benefits">
        <h2>Why Choose Authorized Kawasaki Service?</h2>
        <div className="benefits-list">
          <div className="benefit-item">
            <h4>Certified Technicians</h4>
            <p>Trained and certified by Kawasaki to work on your motorcycle</p>
          </div>
          <div className="benefit-item">
            <h4>Genuine Parts</h4>
            <p>Only genuine Kawasaki parts used in all service and repairs</p>
          </div>
          <div className="benefit-item">
            <h4>Advanced Equipment</h4>
            <p>State-of-the-art diagnostic and service equipment</p>
          </div>
          <div className="benefit-item">
            <h4>Warranty Protection</h4>
            <p>Service performed at authorized dealers maintains your warranty</p>
          </div>
        </div>
      </section>

      <section className="book-service">
        <h2>Book Your Service</h2>
        <p>Schedule a service appointment at your nearest authorized Kawasaki dealer</p>
        <div className="service-actions">
          <button className="primary-btn">Book Appointment</button>
          <button className="secondary-btn">Find a Dealer</button>
        </div>
      </section>
    </div>
  );
}

export default Service;


