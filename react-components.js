// src/components/Hero.js
import React from 'react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">Empowering Businesses with Technology</h1>
            <p className="hero-subtitle">
              Sensgrow is a leading technology company specializing in innovative 
              software solutions, web development, and AI-powered applications. 
              We help businesses transform digitally and achieve their goals through 
              cutting-edge technology.
            </p>
            <div className="hero-buttons">
              <button 
                className="btn btn--primary" 
                onClick={() => scrollToSection('about')}
              >
                Learn More
              </button>
              <button 
                className="btn btn--outline" 
                onClick={() => scrollToSection('contact')}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-placeholder">
            🚀
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

// src/components/About.js
import React from 'react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Sensgrow</h2>
        <div className="section-subtitle">
          <p>
            At Sensgrow, we believe that technology should empower businesses to reach 
            their full potential. Founded with a vision to bridge the gap between 
            complex technology and practical business solutions, we have been helping 
            companies across various industries transform their operations and achieve 
            sustainable growth.
          </p>
          <br />
          <p>
            Our team of experienced developers, designers, and consultants work 
            collaboratively to deliver customized solutions that not only meet your 
            current needs but also scale with your business as it grows. We pride 
            ourselves on our commitment to quality, innovation, and customer satisfaction.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

// src/components/Services.js
import React from 'react';

const services = [
  {
    id: 1,
    title: "Web Development",
    description: "Modern, responsive websites and web applications built with latest technologies",
    icon: "🌐"
  },
  {
    id: 2,
    title: "Software Solutions",
    description: "Custom software development tailored to your business needs",
    icon: "💻"
  },
  {
    id: 3,
    title: "AI/ML Development",
    description: "Intelligent solutions powered by artificial intelligence and machine learning",
    icon: "🤖"
  },
  {
    id: 4,
    title: "Business Consulting",
    description: "Strategic technology consulting to optimize your business processes",
    icon: "📊"
  }
];

const Services = () => {
  return (
    <section id="services" className="section section--dark">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">
          We offer comprehensive technology solutions to help your business thrive 
          in the digital age. Our expert team delivers quality results that drive growth.
        </p>
        
        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <span className="service-icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

// src/components/Projects.js
import React, { useState } from 'react';

const projectsData = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration",
    category: "Web Dev",
    technologies: ["React", "Node.js", "MongoDB"]
  },
  {
    id: 2,
    title: "AI Chatbot System",
    description: "Intelligent customer service chatbot with NLP capabilities",
    category: "AI/ML",
    technologies: ["Python", "TensorFlow", "Flask"]
  },
  {
    id: 3,
    title: "Inventory Management API",
    description: "RESTful API for inventory tracking and management",
    category: "Backend",
    technologies: ["Node.js", "Express", "PostgreSQL"]
  },
  {
    id: 4,
    title: "Data Analytics Dashboard",
    description: "Interactive dashboard for business intelligence",
    category: "Web Dev",
    technologies: ["React", "D3.js", "Python"]
  },
  {
    id: 5,
    title: "Mobile App Backend",
    description: "Scalable backend infrastructure for mobile applications",
    category: "Backend",
    technologies: ["Express", "Redis", "AWS"]
  },
  {
    id: 6,
    title: "Predictive Analytics Model",
    description: "Machine learning model for sales forecasting",
    category: "AI/ML",
    technologies: ["Python", "Scikit-learn", "Pandas"]
  }
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const categories = ['all', 'Web Dev', 'Backend', 'AI/ML'];
  
  const filteredProjects = activeFilter === 'all' 
    ? projectsData 
    : projectsData.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Our Projects</h2>
        <p className="section-subtitle">
          Take a look at some of our recent projects that showcase our expertise 
          in various technologies and industries.
        </p>
        
        <div className="projects-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
              onClick={() => setActiveFilter(category)}
            >
              {category === 'all' ? 'All' : category}
            </button>
          ))}
        </div>
        
        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

// src/components/Contact.js
import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      message: ''
    });
  };

  return (
    <section id="contact" className="section section--dark">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Ready to start your next project? Contact us today and let's discuss 
          how we can help your business grow with technology.
        </p>
        
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your full name"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="your.email@example.com"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Your phone number"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Your address"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Tell us about your project..."
              rows="5"
            ></textarea>
          </div>
          
          <button type="submit" className="form-submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;